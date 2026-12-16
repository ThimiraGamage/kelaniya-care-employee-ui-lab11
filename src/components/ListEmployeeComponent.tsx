import { useState } from 'react'
import type { MouseEvent } from 'react'
import type { Employee } from '../types/Employee'

interface ListEmployeeProps {
  employees: Employee[]
  onDelete: (id: number) => void
}

function ListEmployeeComponent({ employees, onDelete }: ListEmployeeProps) {
  const [selectedId, setSelectedId] = useState<number | null>(null)

  const handleRowClick = (event: MouseEvent<HTMLTableRowElement>, id: number) => {
    console.log(`Employee id: ${id}`, event)
    setSelectedId(id)
  }
  const handleDeleteClick = (event: MouseEvent<HTMLButtonElement>, id: number) => {
    event.stopPropagation()
    onDelete(id)
  }

  return (
    <div>
      <h3 className="text-primary">
        Employee List <span className="badge bg-secondary">{employees.length}</span>
      </h3>
      {employees.length === 0 ? (
        <p className="text-muted">No employees found in this department.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-striped table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th scope="col">ID</th><th scope="col">First Name</th>
                <th scope="col">Last Name</th><th scope="col">Email</th>
                <th scope="col">Department</th><th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}
                  className={selectedId === employee.id ? 'table-primary' : ''}
                  onClick={(event) => handleRowClick(event, employee.id)}>
                  <td>{employee.id}</td><td>{employee.firstname}</td>
                  <td>{employee.lastname}</td><td>{employee.email}</td>
                  <td>{employee.department}</td>
                  <td>
                    <button type="button" className="btn btn-sm btn-outline-danger"
                      onClick={(event) => handleDeleteClick(event, employee.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default ListEmployeeComponent
