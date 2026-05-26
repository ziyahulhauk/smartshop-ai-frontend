import {
  Link,
  NavLink,
} from "react-router-dom";

import {
  FaShoppingCart,
  FaHeart,
  FaRobot,
  FaUserShield,
  FaSignOutAlt,
  FaHome,
} from "react-icons/fa";

function Navbar() {
  const handleLogout = () => {
    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "userId"
    );

    window.location.reload();
  };

  return (
    <nav className="w-full backdrop-blur-xl bg-black/40 border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col lg:flex-row items-center justify-between gap-5">
        
        {/* LOGO */}
        <Link to="/">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-green-500 flex items-center justify-center text-white text-2xl shadow-xl">
              🛒
            </div>

            <div>
              <h1 className="text-3xl font-extrabold tracking-[4px] text-white">
                SMARTSHOP AI
              </h1>

              <p className="text-gray-400 text-sm tracking-[3px]">
                FUTURE STORE
              </p>
            </div>
          </div>
        </Link>

        {/* MENU */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          
          <NavLink
            to="/home"
            className={({ isActive }) =>
              `px-5 py-3 rounded-2xl flex items-center gap-2 font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-green-500 text-white shadow-xl"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`
            }
          >
            <FaHome />
            Home
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `px-5 py-3 rounded-2xl flex items-center gap-2 font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-green-500 text-white shadow-xl"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`
            }
          >
            <FaShoppingCart />
            Cart
          </NavLink>

          <NavLink
            to="/wishlist"
            className={({ isActive }) =>
              `px-5 py-3 rounded-2xl flex items-center gap-2 font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-pink-500 text-white shadow-xl"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`
            }
          >
            <FaHeart />
            Wishlist
          </NavLink>

          <NavLink
            to="/ai"
            className={({ isActive }) =>
              `px-5 py-3 rounded-2xl flex items-center gap-2 font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-blue-500 text-white shadow-xl"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`
            }
          >
            <FaRobot />
            AI Assistant
          </NavLink>

          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `px-5 py-3 rounded-2xl flex items-center gap-2 font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-green-600 text-white shadow-xl"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`
            }
          >
            <FaUserShield />
            Admin
          </NavLink>

          {/* LOGOUT */}
          <button
            onClick={
              handleLogout
            }
            className="px-5 py-3 rounded-2xl flex items-center gap-2 font-semibold bg-red-500 hover:bg-red-600 text-white transition-all duration-300 shadow-xl"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;