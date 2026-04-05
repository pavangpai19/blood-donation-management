import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-white dark:bg-gray-900 border-r dark:border-gray-800 p-4">
      <h2 className="text-xl font-bold mb-6">🩸 Blood System</h2>

      <nav className="space-y-3">
        <Link to="/donor" className="block hover:text-primary">Donor</Link>
        <Link to="/hospital" className="block hover:text-primary">Hospital</Link>
        <Link to="/bloodbank" className="block hover:text-primary">Blood Bank</Link>
      </nav>
    </div>
  );
}