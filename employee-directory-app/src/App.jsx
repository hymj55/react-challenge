import React, { useState } from 'react'
import './App.css';
import Header from './components/Header.jsx'
import EmployeeList from './components/EmployeeList.jsx'
import { employees } from './data/employeeData.jsx'

function App() {
  // State to track the selected department
  const [selectedDept, setSelectedDept] = useState('All');

  // Filter employees based on selected department
  const filteredEmployees = selectedDept === 'All'
    ? employees
    : employees.filter(employee => employee.department === selectedDept);

  return (
    <>
      <Header
        selectedDept={selectedDept}
        setSelectedDept={setSelectedDept}/>
      <EmployeeList employees={filteredEmployees}/>
    </>
  )
}

export default App
