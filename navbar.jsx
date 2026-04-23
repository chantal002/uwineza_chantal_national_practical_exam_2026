import { Link } from "react-router-dom";

export default function navbar() {
  return (
    <nav className="flex gap-4 p-4 bg-gray-800 text-white">
      <Link to="/employees">Employee</Link>
      <Link to="/departments">Department</Link>
      <Link to="/salaries">Salary</Link>
      <Link to="/reports">Reports</Link>
      <button>Logout</button>
    </nav>
  );
}