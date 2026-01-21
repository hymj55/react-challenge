import { Fragment } from 'react';
import { employees } from '../data/employeeData.jsx'
import EmployeeCard from './EmployeeCard.jsx';


const EmployeeList = ({ employees }) => {
    return (
        <Fragment>
            {employees.length === 0
                ? (<h3>No employees found for this department</h3>) // Show message if no employees
                : (employees.map(employee => (
                    <EmployeeCard key={employee.id} employee={employee}/>   // Renders EmployeeCard for each employee
                )))}
        </Fragment>
    );
};

export default EmployeeList