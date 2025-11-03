import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Login from './Login'; // ✅ Add this import

const Navbar = () => {
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = (
    <>
      <li><Link to="/">Home</Link></li>
      <li><Link to="/course">Courses</Link></li>
      <li><Link to="/contact">Contact</Link></li>
      <li><Link to="/about">About</Link></li>
    </>
  );

  return (
    <div
      className={`max-w-screen-2xl container mx-auto md:px-20 px-4 fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        sticky ? "bg-base-200 shadow-md py-2 duration-200" : "bg-transparent py-4"
      }`}
    >
      <div className="navbar">
        {/* ====== Left (Logo + Dropdown) ====== */}
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow"
            >
              {navItems}
            </ul>
          </div>

          <Link to="/" className="text-2xl font-bold cursor-pointer">
            BookLogo
          </Link>
        </div>

        {/* ====== Center (Menu + Search) ====== */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 space-x-6">{navItems}</ul>
        </div>

        <div className="navbar-center hidden md:flex ml-6">
          <label className="input input-bordered flex items-center gap-2">
            <input type="text" className="grow" placeholder="Search" />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5 opacity-70"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
          </label>
        </div>

        {/* ====== Right (Login Button + Modal) ====== */}
        <div className="navbar-end">
          <a
            href="#"
            onClick={() => document.getElementById('my_modal_3').showModal()}
            className="bg-black text-white px-4 py-2 rounded-md hover:bg-slate-800 duration-300 cursor-pointer"
          >
            Login
          </a>
        </div>

        {/* ✅ Login Modal Component */}
        <Login />
      </div>
    </div>
  );
};

export default Navbar;
