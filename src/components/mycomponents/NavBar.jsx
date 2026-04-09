import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav className="w-full h-32 text-gray-700  font-semibold flex items-center justify-between px-32">
      <h1 className="text-2xl italic">
        TAS<span className="text-4xl text-green-600">K</span>
      </h1>
      <ul className="flex space-x-4">
        <li>
          <a href="/">Home</a>
        </li>
        <li>
          <Link to={"/login"}>Login</Link>
        </li>
      </ul>
    </nav>
  );
}
