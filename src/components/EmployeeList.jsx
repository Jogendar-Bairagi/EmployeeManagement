import React from 'react';
import { useEmployeeContext } from '../context/EmployeeContext';
import EmployeeRow from './EmployeeRow';

function EmployeeList() {
  const { employees, searchTerm } = useEmployeeContext();

  const filteredEmployees = employees.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (filteredEmployees.length === 0) {
    return (
      <div className="card empty-state">
        <div className="empty-icon">👥</div>
        <h3 className="empty-title">
          No employees found
        </h3>
        <p className="empty-text">
          {searchTerm ? `No employees match "${searchTerm}"` : 'Get started by adding your first employee.'}
        </p>
      </div>
    );
  }

  return (
    <div className="card table-container">
      <div className="table-header">
        <h3>Employee List ({filteredEmployees.length})</h3>
      </div>
      
      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredEmployees.map((employee) => (
            <EmployeeRow key={employee.id} employee={employee} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;
