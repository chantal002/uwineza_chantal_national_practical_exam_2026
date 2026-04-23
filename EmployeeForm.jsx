import { useState } from "react";

export default function EmployeeForm({ addEmployee }) {
  const [name, setName] = useState("");
  const [dept, setDept] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addEmployee({ name, dept });
    setName("");
    setDept("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
        className="border p-2"
      />
      <input
        value={dept}
        onChange={(e) => setDept(e.target.value)}
        placeholder="Department"
        className="border p-2"
      />
      <button className="bg-blue-500 text-white p-2">Add</button>
    </form>
  );
}