import { useEffect, useState } from "react";
import { fetchData } from "../services/api";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchData ().then(data => {
      setEmployees(data.employees);;
    });
  }, []);

  return (
    <div>
      <h2>Employee List</h2>

      {employees.map((emp, index) => (
        <div key={index}>
          <p><strong>Name:</strong> {emp.name}</p>
          <p><strong>Role:</strong> {emp.role?.plaintext}</p>
          <p><strong>ID:</strong> {emp.id}</p>
          <p><strong>Date:</strong> {emp.dateOfJoining}</p>
        </div>
      ))}
    </div>
  );
};

export default EmployeeList;


// tdcfmList {
//         items {
//           name
//           role {
//             plaintext
//           }
//           id
//           dateOfJoining
//         }
//       }
//       newModelList {
//         items {
//           departmentId
//           departmentName
//         }
//       }