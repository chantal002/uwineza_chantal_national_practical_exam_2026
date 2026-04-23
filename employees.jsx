import { useState } from "react";
import employeeForm from "../components/employeeForm";
import employeeTable from "../components/employeeTable";

export default function employees() {
  const [employees, setEmployees] = useState([]);

  const addemployee = (emp) => {
    setemployees([...employees, emp]);
  };

  return (
    <div className="p-4">
      <h1>employees</h1>
      <employeeForm addEmployee={addemployee} />
      <employeeTable employees={employees} />
    </div>
  );
}