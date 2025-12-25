import React from 'react';
import { useEmployeeContext } from '../context/EmployeeContext';

function EmployeeRow({ employee }) {
  const { setEditingEmployee, deleteEmployee } = useEmployeeContext();

  return (
    <tr className="table-row">
      <td className="table-cell name-cell">{employee.name}</td>
      <td className="table-cell">{employee.role}</td>
      <td className="table-cell">{employee.email}</td>
      <td className="table-cell">{employee.phone || 'N/A'}</td>
      <td className="table-cell actions-cell">
        <button
          onClick={() => setEditingEmployee(employee)}
          className="btn btn-edit"
        >
          Edit
        </button>
        <button
          onClick={() => deleteEmployee(employee.id)}
          className="btn btn-danger"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default EmployeeRow;
