import { useState } from "react";

export default function DepartmentForm({ addDepartment }) {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addDepartment({ name, location });
    setName("");
    setLocation("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Department Name"
        className="border p-2"
      />
      <input
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        placeholder="Location"
        className="border p-2"
      />
      <button className="bg-green-500 text-white p-2">
        Add Department
      </button>
    </form>
  );
}