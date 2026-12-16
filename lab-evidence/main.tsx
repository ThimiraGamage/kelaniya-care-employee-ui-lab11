import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import ListGroup from '../src/components/ListGroup'
import AlertBox from '../src/components/AlertBox'

declare global {
  interface Window {
    labLogs: { level: string; message: string }[]
  }
}

const departments = ['Administration', 'Nursing', 'Pharmacy']
const mode = new URLSearchParams(location.search).get('mode') ?? 'bootstrap'

function ConsoleOutput() {
  const [, update] = useState(0)
  useEffect(() => {
    const refresh = () => update((value) => value + 1)
    window.addEventListener('lab-console', refresh)
    refresh()
    return () => window.removeEventListener('lab-console', refresh)
  }, [])
  const logs = window.labLogs.filter(({ message }) => !message.includes('Download the React DevTools'))
  return (
    <section className="mt-4 border rounded p-3 bg-light">
      <h6>Captured browser console</h6>
      <pre className="mb-0 text-wrap small">{logs.map(({ level, message }) => `[${level}] ${message}`).join('\n') || 'No messages.'}</pre>
    </section>
  )
}

function MissingKeyList() {
  return <><h3>Departments</h3><ul className="list-group">{departments.map((name) => <li className="list-group-item">{name}</li>)}</ul></>
}

function ChildrenDemo() {
  const [visible, setVisible] = useState(true)
  return <>
    {visible && <AlertBox type="info" onClose={() => setVisible(false)}>
      <h5>Welcome to the Employee Management System</h5>
      <p className="mb-0">This message is passed to AlertBox as children.</p>
    </AlertBox>}
    <ListGroup heading="Departments" items={departments} />
  </>
}

function BubblingDemo() {
  const [stop, setStop] = useState(true)
  return <>
    <h3>Delete click comparison</h3>
    <label className="form-check mb-3">
      <input className="form-check-input" type="checkbox" checked={stop} onChange={(event) => setStop(event.target.checked)} />
      <span className="form-check-label">Use event.stopPropagation()</span>
    </label>
    <table className="table table-bordered"><tbody>
      <tr onClick={() => console.log('Row handler: Employee id: 2')}>
        <td>Navod Gunasinghe</td><td><button className="btn btn-outline-danger" onClick={(event) => {
          if (stop) event.stopPropagation()
          console.log('Delete callback: 2')
        }}>Delete</button></td>
      </tr>
    </tbody></table>
    <p className="text-muted small">The row is kept here so both event handlers can be compared.</p>
  </>
}

function Evidence() {
  if (mode === 'bootstrap') return <main className="container mt-4">
    <h1 className="text-primary">Hospital Employee Management</h1>
    <button className="btn btn-primary">Bootstrap works</button>
  </main>
  return <main className="container mt-4">
    <p className="text-secondary small">Lab 11 | Component experiments</p>
    {mode === 'missing-key' && <MissingKeyList />}
    {mode === 'empty' && <ListGroup heading="Departments" items={[]} />}
    {mode === 'events' && <ListGroup heading="Departments" items={departments} onItemClick={(item) => console.log(`Selected department: ${item}`)} />}
    {mode === 'children' && <ChildrenDemo />}
    {mode === 'independent' && <div className="row">
      <div className="col-6" data-testid="first-list"><ListGroup heading="Departments" items={departments} /></div>
      <div className="col-6" data-testid="second-list"><ListGroup heading="Departments" items={departments} /></div>
    </div>}
    {mode === 'bubbling' && <BubblingDemo />}
    {['missing-key', 'events', 'bubbling'].includes(mode) && <ConsoleOutput />}
  </main>
}

createRoot(document.getElementById('root')!).render(<Evidence />)
