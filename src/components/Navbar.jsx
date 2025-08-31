import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-yellow-600 via-amber-300 to-orange-400 shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-10">
      <Link to="/" className="text-xl font-bold text-white">
        🍽️ Recipe App
      </Link>
      <div className="space-x-4">
        <Link to="/" className="text-white hover:bg-yellow-200/30 hover:p-3 rounded-2xl">
          Home
        </Link>
        <Link to="/favorites" className="text-white hover:bg-yellow-200/30 hover:p-3 rounded-2xl">
          Favorites 
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
