import React from "react";

const EmployeeCard = ({ employee }) => {
    // Renders a individual employee card with name, department, and active status
    return (
        <div className={`card ${employee.isActive ? 'active' : 'inactive'}`}>
            <h3>{employee.name}</h3>
            <p>Department: {employee.department}</p>
            <h4>{employee.isActive ? 'Active Employee' : 'Inactive Employee'}</h4>
        </div>
    );
}

export default EmployeeCard