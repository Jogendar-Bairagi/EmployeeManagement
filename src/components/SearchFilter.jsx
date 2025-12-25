import React from 'react';
import { useEmployeeContext } from '../context/EmployeeContext';

function SearchFilter() {
  const { setSearchTerm } = useEmployeeContext();

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="card search-container">
      <label className="label">Search Employees</label>
      <div className="search-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          onChange={handleSearch}
          className="input search-input"
          placeholder="Search by name, role, or email..."
        />
      </div>
    </div>
  );
}

export default SearchFilter;
