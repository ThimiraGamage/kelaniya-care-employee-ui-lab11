import { useState } from 'react'
import AlertBox from './components/AlertBox'
import ListEmployeeComponent from './components/ListEmployeeComponent'
import ListGroup from './components/ListGroup'
import { ALL_DEPARTMENTS, departments, initialEmployees } from './data/employees'
import type { Employee } from './types/Employee'

function App() {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees)
  const [department, setDepartment] = useState<string>(ALL_DEPARTMENTS)
  const [message, setMessage] = useState<string | null>(null)

  const visibleEmployees = department === ALL_DEPARTMENTS
    ? employees
    : employees.filter((employee) => employee.department === department)

  const handleDelete = (id: number) => {
    const removed = employees.find((employee) => employee.id === id)
    setEmployees((previous) => previous.filter((employee) => employee.id !== id))
    if (removed) setMessage(`${removed.firstname} ${removed.lastname}`)
  }

  return (
    <>
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand mb-0 h1">Kelaniya Care | Employee Management</span>
        </div>
      </nav>
      <main className="container mt-4">
        {message && (
          <AlertBox type="warning" onClose={() => setMessage(null)}>
            <strong>Employee removed:</strong> {message}
          </AlertBox>
        )}
        <div className="row">
          <div className="col-md-3 mb-3">
            <ListGroup heading="Departments" items={[ALL_DEPARTMENTS, ...departments]}
              initialIndex={0} onItemClick={setDepartment} />
          </div>
          <div className="col-md-9">
            <ListEmployeeComponent employees={visibleEmployees} onDelete={handleDelete} />
          </div>
        </div>
      </main>
    </>
  )
}

export default App
