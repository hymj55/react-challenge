import { Fragment } from "react"
import React from "react"

function Header({ selectedDept, setSelectedDept }) {
    return (
        <Fragment>
            <h1>Employee Directory</h1>
            <label>Select Department: </label>
            <select
                value={selectedDept}
                onChange={(event) => setSelectedDept(event.target.value)}> {/* Update selected department when the user changes the selection */}
            <option value="All">All</option>
            <option value="Engineering">Engineering</option>
            <option value="Marketing">Marketing</option>
            <option value="Human Resources">Human Resources</option>
            <option value="Finance">Finance</option>
            <option value="Sales">Sales</option>
            <option value="Customer Service">Customer Service</option>
            </select>
        </Fragment>
    )
}

export default Header