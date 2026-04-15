import React, { useEffect, useState } from "react";
import { fetchData } from "../services/api";

const Department = () => {
    const [department , setDepartment] = useState([]);

    useEffect(() => {
        fetchData().then( data => {
            setDepartment(data.departments);
        })
    },[])
    return(
        <div>
            <h2>Department List</h2>
            {
               department.map((dept, index) => (
                <div key={index}>
                <p><strong>Name:</strong> {dept.departmentId}</p>
                <p><strong>Description:</strong> {dept.departmentName}</p>
                </div>
            ))}
        </div>
    )
}

export default Department