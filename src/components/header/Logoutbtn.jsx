import React from "react";
import { useDispatch } from "react-redux";
import authService from "../../appwrite/auth";
import { logout } from "../../store/authSlice";

function Logoutbtn() {
  const dispatch = useDispatch();

  const btnHandler = () => {
    authService.logout().then(() => {
      dispatch(logout());
    });
  };

  return (
    <button
      onClick={btnHandler}
      className="group relative px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-purle-600 text-white font-semibold text-sm tracking-wide
                 shadow-lg shadow-purple-500/30 transition-all duration-300
                 hover:shadow-xl hover:shadow-purple-500/50 hover:scale-105
                 before:absolute before:inset-0 before:rounded-full before:bg-white before:opacity-0 before:transition-opacity before:duration-300
                 hover:before:opacity-10 overflow-hidden"
    >
      <span className="relative z-10 flex items-center space-x-2">
        <span>Logout</span>
        <svg
          className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 16l4-4m0 0l-4-4m4 4H7"
          />
        </svg>
      </span>
      <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-full"></span>
    </button>
  );
}

export default Logoutbtn;
