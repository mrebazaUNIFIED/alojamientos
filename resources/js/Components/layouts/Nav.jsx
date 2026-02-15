import React from "react";


export const Nav = () => {
  return (
    <nav className="bg-brand-primary shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          
          <a href="/" className="flex items-center">
            <img
              src="/assets/logo/logo-empresa.webp"
              alt="UrbanStay Logo"
              className="h-[125px] w-auto"
            />
          </a>

          <div className="flex items-center space-x-1"></div>

          <div className="flex items-center space-x-3">
            
            <button className="flex items-center space-x-2 text-white hover:bg-brand-secondary px-3 py-2 rounded transition">
              <svg
                className="w-6 h-6"
                viewBox="0 0 36 36"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path fill="#D91023" d="M4 5h9v26H4z" />
                <path fill="#EEE" d="M13 5h10v26H13z" />
                <path fill="#D91023" d="M23 5h9v26h-9z" />
              </svg>
              <span className="font-medium">PEN</span>
            </button>

            <button className="bg-transparent border border-white text-white px-4 py-2 rounded font-medium hover:bg-brand-secondary transition">
              Hazte una cuenta
            </button>

            <button className="bg-transparent border border-white text-white px-4 py-2 rounded font-medium hover:bg-brand-secondary transition">
              Inicia sesión
            </button>

          </div>
        </div>
      </div>
    </nav>
  );
};
