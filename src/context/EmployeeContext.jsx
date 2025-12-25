import React, { createContext, useContext, useReducer, useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const EmployeeContext = createContext();

const initialEmployees = [
  {
    id: 1,
    name: 'John Doe',
    role: 'Software Engineer',
    email: 'john.doe@company.com',
    phone: '+1 (555) 123-4567'
  },
  {
    id: 2,
    name: 'Jane Smith',
    role: 'Product Manager',
    email: 'jane.smith@company.com',
    phone: '+1 (555) 987-6543'
  },
  {
    id: 3,
    name: 'Mike Johnson',
    role: 'UI/UX Designer',
    email: 'mike.johnson@company.com',
    phone: '+1 (555) 456-7890'
  }
];

function employeeReducer(state, action) {
  switch (action.type) {
    case 'SET_EMPLOYEES':
      return { ...state, employees: action.payload };
    case 'ADD_EMPLOYEE':
      return { 
        ...state, 
        employees: [action.payload, ...state.employees],
        editingEmployee: null 
      };
    case 'UPDATE_EMPLOYEE':
      return {
        ...state,
        employees: state.employees.map(emp => 
          emp.id === action.payload.id ? action.payload : emp
        ),
        editingEmployee: null
      };
    case 'DELETE_EMPLOYEE':
      return {
        ...state,
        employees: state.employees.filter(emp => emp.id !== action.payload)
      };
    case 'SET_EDITING_EMPLOYEE':
      return { ...state, editingEmployee: action.payload };
    case 'SET_SEARCH_TERM':
      return { ...state, searchTerm: action.payload };
    default:
      return state;
  }
}

export function EmployeeProvider({ children }) {
  const [state, dispatch] = useReducer(employeeReducer, {
    employees: initialEmployees,
    editingEmployee: null,
    searchTerm: ''
  });

  const [storedEmployees, setStoredEmployees] = useLocalStorage('employees', initialEmployees);

  useEffect(() => {
    if (storedEmployees.length > 0) {
      dispatch({ type: 'SET_EMPLOYEES', payload: storedEmployees });
    }
  }, []);

  useEffect(() => {
    setStoredEmployees(state.employees);
  }, [state.employees, setStoredEmployees]);

  const addEmployee = (employee) => {
    const newEmployee = {
      ...employee,
      id: Date.now()
    };
    dispatch({ type: 'ADD_EMPLOYEE', payload: newEmployee });
  };

  const updateEmployee = (employee) => {
    dispatch({ type: 'UPDATE_EMPLOYEE', payload: employee });
  };

  const deleteEmployee = (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      dispatch({ type: 'DELETE_EMPLOYEE', payload: id });
    }
  };

  const setEditingEmployee = (employee) => {
    dispatch({ type: 'SET_EDITING_EMPLOYEE', payload: employee });
  };

  const setSearchTerm = (term) => {
    dispatch({ type: 'SET_SEARCH_TERM', payload: term });
  };

  const value = {
    ...state,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    setEditingEmployee,
    setSearchTerm
  };

  return (
    <EmployeeContext.Provider value={value}>
      {children}
    </EmployeeContext.Provider>
  );
}

export const useEmployeeContext = () => {
  const context = useContext(EmployeeContext);
  if (!context) {
    throw new Error('useEmployeeContext must be used within EmployeeProvider');
  }
  return context;
};
