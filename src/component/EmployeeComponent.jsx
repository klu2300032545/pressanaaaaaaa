import React, { useState } from "react";
import EmployeeService from "../service/EmployeeService";
import { useNavigate } from "react-router-dom";
import "../style/employeeform.css";

function EmployeeComponent() {
    const navigate = useNavigate();

    const [employee, setEmployee] = useState({
        firstName: "",
        lastName: "",
        emailId: ""
    });

    const handleChange = (e) => {
        setEmployee({ ...employee, [e.target.name]: e.target.value });
    };

    const saveEmployee = (e) => {
        e.preventDefault();

        EmployeeService.createEmployee(employee)
            .then(() => {
                navigate("/employees");
            })
            .catch((err) => console.log(err));
    };

    return (
        <div className="form-container">
            <div className="form-card">
                <h2>Add Employees</h2>

                <input
                    name="firstName"
                    placeholder="Enter FirstName"
                    onChange={handleChange}
                    className="form-input"
                />

                <input
                    name="lastName"
                    placeholder="Enter LastName"
                    onChange={handleChange}
                    className="form-input"
                />

                <input
                    name="emailId"
                    placeholder="Enter Email"
                    onChange={handleChange}
                    className="form-input"
                />

                <button className="save-btn" onClick={saveEmployee}>
                    Save
                </button>
            </div>
        </div>
    );
}

export default EmployeeComponent;
