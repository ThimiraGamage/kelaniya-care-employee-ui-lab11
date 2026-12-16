import { useState } from 'react'
import type { MouseEvent } from 'react'

interface ListGroupProps {
  heading: string
  items: string[]
  initialIndex?: number
  onItemClick?: (item: string) => void
}

function ListGroup({ heading, items, initialIndex, onItemClick }: ListGroupProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(initialIndex ?? null)

  const handleClick = (event: MouseEvent<HTMLLIElement>, index: number, item: string) => {
    console.log(`Item index: ${index}`, event)
    setSelectedIndex(index)
    onItemClick?.(item)
  }

  return (
    <>
      <h3>{heading}</h3>
      {items.length === 0 ? <p>No items available.</p> : (
        <ul className="list-group">
          {items.map((item, index) => (
            <li key={item}
              className={`list-group-item ${selectedIndex === index ? 'active' : ''}`}
              style={{ cursor: 'pointer' }} tabIndex={0}
              aria-current={selectedIndex === index ? 'true' : undefined}
              onClick={(event) => handleClick(event, index, item)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  event.currentTarget.click()
                }
              }}>
              {item}
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default ListGroup
