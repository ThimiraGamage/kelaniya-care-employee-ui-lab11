import { test, expect } from '@playwright/test'
import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const shots = path.resolve('../screenshots')
mkdirSync(shots, { recursive: true })
const observations = {}
const capture = async (page, name, height = 570) => {
  await page.setViewportSize({ width: 1400, height })
  await page.screenshot({ path: path.join(shots, `${name}.png`) })
}

test('complete employee workflow', async ({ page }) => {
  const errors = []
  const logs = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => logs.push(message.text()))
  await page.goto('/')
  await expect(page.locator('tbody tr')).toHaveCount(8)
  await expect(page.locator('li.active')).toHaveText('All departments')
  await expect(page.locator('h3 .badge')).toHaveText('8')
  await capture(page, '06-employee-list', 650)

  const amara = page.locator('tbody tr').filter({ hasText: 'Amara' })
  await amara.locator('td').first().click()
  await expect(amara).toHaveClass('table-primary')
  await capture(page, '07-selected-row', 650)

  await page.getByText('Nursing', { exact: true }).first().click()
  await expect(page.locator('li.active')).toHaveText('Nursing')
  await expect(page.locator('tbody tr')).toHaveCount(2)
  await expect(page.locator('h3 .badge')).toHaveText('2')
  await expect(page.locator('tbody')).toContainText('Amara')
  await expect(page.locator('tbody')).toContainText('Dilini')
  await expect(page.locator('tbody')).not.toContainText('Navod')
  await capture(page, '10-department-filter', 440)

  logs.length = 0
  await page.getByRole('button', { name: 'Delete' }).first().click()
  await expect(page.locator('tbody tr')).toHaveCount(1)
  await expect(page.getByRole('alert')).toContainText('Employee removed: Amara Senarath')
  expect(logs.some((entry) => entry.includes('Employee id:'))).toBe(false)
  observations.deleteWithStopPropagation = [...logs]
  await capture(page, '11-employee-removed', 470)
  await page.getByRole('button', { name: 'Close', exact: true }).click()
  await expect(page.getByRole('alert')).toHaveCount(0)

  await page.getByText('IT Services', { exact: true }).first().click()
  await expect(page.locator('tbody tr')).toHaveCount(1)
  await page.getByRole('button', { name: 'Delete' }).click()
  await expect(page.getByText('No employees found in this department.')).toBeVisible()
  await expect(page.locator('h3 .badge')).toHaveText('0')
  await expect(page.getByRole('alert')).toContainText('Navod Gunasinghe')
  await capture(page, '12-empty-department', 460)

  await page.getByText('All departments', { exact: true }).click()
  await expect(page.locator('tbody tr')).toHaveCount(6)
  await expect(page.locator('tbody')).not.toContainText('Amara')
  await expect(page.locator('tbody')).not.toContainText('Navod')
  await page.reload()
  await expect(page.locator('tbody tr')).toHaveCount(8)

  for (const [department, count] of [['Administration', 2], ['Nursing', 2], ['Pharmacy', 1], ['Laboratory', 2], ['IT Services', 1]]) {
    await page.locator('li').filter({ hasText: new RegExp(`^${department}$`) }).click()
    await expect(page.locator('tbody tr')).toHaveCount(count)
  }
  await page.setViewportSize({ width: 390, height: 844 })
  const list = await page.locator('ul').boundingBox()
  const table = await page.locator('.table-responsive').boundingBox()
  expect(table.y).toBeGreaterThan(list.y + list.height)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  await page.getByText('All departments', { exact: true }).click()
  await page.screenshot({ path: path.join(shots, 'mobile-check.png'), fullPage: true })
  for (let index = 0; index < 8; index += 1) await page.getByRole('button', { name: 'Delete' }).first().click()
  await expect(page.getByText('No employees found in this department.')).toBeVisible()
  await expect(page.locator('h3 .badge')).toHaveText('0')
  expect(errors).toEqual([])
  observations.workflow = 'All five filters, row selection, delete, alert close, empty list, all deleted, refresh reset and mobile layout passed.'
})

test('component exercises', async ({ page }) => {
  const logs = []
  page.on('console', (message) => logs.push(message.text()))
  await page.goto('/lab-evidence/?mode=bootstrap')
  await expect(page.getByRole('button', { name: 'Bootstrap works' })).toBeVisible()
  await capture(page, '01-bootstrap', 260)
  await page.goto('/lab-evidence/?mode=missing-key')
  await expect(page.locator('pre')).toContainText('unique')
  observations.missingKey = logs.find((message) => message.includes('unique') && message.includes('key'))
  await capture(page, '02-missing-key', 460)
  await page.goto('/lab-evidence/?mode=empty')
  await expect(page.getByText('No items available.')).toBeVisible()
  await capture(page, '03-empty-list', 240)
  await page.goto('/lab-evidence/?mode=events')
  await page.getByText('Nursing', { exact: true }).click()
  await expect(page.locator('li.active')).toHaveText('Nursing')
  await expect(page.locator('pre')).toContainText('Item index: 1')
  await expect(page.locator('pre')).toContainText('Selected department: Nursing')
  observations.typedClick = 'Item index: 1; Selected department: Nursing'
  await capture(page, '04-click-state', 430)
  await page.goto('/lab-evidence/?mode=children')
  await expect(page.getByRole('alert')).toContainText('This message is passed to AlertBox as children.')
  await capture(page, '05-alert-children', 440)
  await page.getByRole('button', { name: 'Close', exact: true }).click()
  await expect(page.getByRole('alert')).toHaveCount(0)
  await page.goto('/lab-evidence/?mode=independent')
  const first = page.getByTestId('first-list')
  const second = page.getByTestId('second-list')
  await first.getByText('Administration', { exact: true }).click()
  await second.getByText('Pharmacy', { exact: true }).click()
  await expect(first.locator('.active')).toHaveText('Administration')
  await expect(second.locator('.active')).toHaveText('Pharmacy')
  observations.independentSelections = ['Administration', 'Pharmacy']
  await capture(page, '08-separate-selections', 330)
})

test('compare delete event bubbling in the actual component', async ({ page }) => {
  // Intercept this development module only; the submitted source is unchanged.
  const logs = []
  page.on('console', (message) => logs.push(message.text()))
  await page.route('**/src/components/ListEmployeeComponent.tsx*', async (route) => {
    const response = await route.fetch()
    const source = (await response.text()).replace('event.stopPropagation();', '').replace('event.stopPropagation()', '')
    await route.fulfill({ response, body: source, headers: { ...response.headers(), 'content-length': undefined } })
  })
  await page.goto('/')
  await expect(page.locator('tbody tr')).toHaveCount(8)
  await page.locator('tbody tr').filter({ hasText: 'Navod' }).getByRole('button', { name: 'Delete' }).click()
  await expect(page.locator('tbody tr')).toHaveCount(7)
  expect(logs.some((message) => message.includes('Employee id: 2'))).toBe(true)
  observations.deleteWithoutStopPropagation = logs.filter((message) => message.includes('Employee id:'))
  writeFileSync(path.join(shots, 'observations.json'), JSON.stringify(observations, null, 2))
})
