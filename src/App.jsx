import React from 'react';
import EmployeeList from './components/EmployeeList.jsx';
import EmployeeForm from './components/EmployeeForm.jsx';
import SearchFilter from './components/SearchFilter.jsx';
import { useEmployeeContext } from './context/EmployeeContext.jsx'; 

function App() {
  const { editingEmployee } = useEmployeeContext();  
  
  return (
    <div className="container">
      <div className="header">
        <h1>Employee Management</h1>
        <p style={{ fontSize: '1.25rem', color: '#e1e6f0ff', maxWidth: '500px', margin: '0 auto' }}>
          Manage your team efficiently with full CRUD operations
        </p>
      </div>

      <div className="grid">
        <SearchFilter />
        <div>
          <EmployeeForm />
        </div>
      </div>

      <EmployeeList />
    </div>
  );
}

export default App;
