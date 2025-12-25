import React, { useState, useEffect } from 'react';
import { useEmployeeContext } from '../context/EmployeeContext';

function EmployeeForm() {
  const { editingEmployee, addEmployee, updateEmployee, setEditingEmployee } = useEmployeeContext();
  
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    email: '',
    phone: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingEmployee) {
      setFormData(editingEmployee);
    } else {
      setFormData({ name: '', role: '', email: '', phone: '' });
    }
  }, [editingEmployee]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    if (editingEmployee) {
      updateEmployee({ ...formData, id: editingEmployee.id });
    } else {
      addEmployee(formData);
    }

    setFormData({ name: '', role: '', email: '', phone: '' });
    setErrors({});
  };

  const handleCancel = () => {
    setEditingEmployee(null);
    setFormData({ name: '', role: '', email: '', phone: '' });
    setErrors({});
  };

  return (
    <div className="card">
      <h2 className="header-h2">
        {editingEmployee ? 'Edit Employee' : 'Add New Employee'}
      </h2>
      
      <form onSubmit={handleSubmit} className="form-section">
        <div className="form-group">
          <label className="label">Full Name *</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={`input ${errors.name ? 'input-error' : ''}`}
            placeholder="Enter employee name"
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="label">Role</label>
            <input
              type="text"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="input"
              placeholder="e.g., Software Engineer"
            />
          </div>

          <div className="form-group">
            <label className="label">Email *</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`input ${errors.email ? 'input-error' : ''}`}
              placeholder="employee@company.com"
            />
            {errors.email && <p className="error">{errors.email}</p>}
          </div>
        </div>

        <div className="form-group">
          <label className="label">Phone</label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="input"
            placeholder="+1 (555) 123-4567"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingEmployee ? 'Update Employee' : 'Add Employee'}
          </button>
          
          {editingEmployee && (
            <button type="button" onClick={handleCancel} className="btn btn-secondary">
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default EmployeeForm;
