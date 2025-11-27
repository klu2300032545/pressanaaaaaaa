import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeService from "../service/EmployeeService";
import "../style/App.css";

function ListEmployeeComponent() {
    const [employees, setEmployees] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = () => {
        EmployeeService.getEmployees().then((res) => {
            setEmployees(res.data);
        });
    };

    const addEmployee = () => {
        navigate("/add-employee");
    };

    const updateEmployee = (id) => {
        navigate(`/edit-employee/${id}`);
    };

    const deleteEmployee = (id) => {
        EmployeeService.deleteEmployee(id).then(() => {
            fetchEmployees();
        });
    };

    return (
        <div className="list-container">
            <h2 className="title">List Of Employees</h2>

            <button className="add-btn" onClick={addEmployee}>
                Add Employee
            </button>

            <table className="emp-table">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Update</th>
                        <th>Delete</th>
                    </tr>
                </thead>

                <tbody>
                    {employees.length > 0 ? (
                        employees.map((emp) => (
                            <tr key={emp.id}>
                                <td>{emp.id}</td>
                                <td>{emp.firstName}</td>
                                <td>{emp.lastName}</td>
                                <td>{emp.emailId}</td>

                                <td>
                                    <button
                                        className="update-btn"
                                        onClick={() => updateEmployee(emp.id)}
                                    >
                                        Update
                                    </button>
                                </td>

                                <td>
                                    <button
                                        className="delete-btn"
                                        onClick={() => deleteEmployee(emp.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="6">No Employees Found</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default ListEmployeeComponent;
