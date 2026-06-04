import React, { useState } from "react";
import { Link } from "react-router-dom";
import photo from "../assets/profile.jpg";
import { FaBars, FaTimes } from "react-icons/fa";

const API_URL = import.meta.env.VITE_API_URL || "";

const Navbar = ({ user, setUser }) => {
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    localStorage.clear();
    setOpen(false);
    window.location.replace("/signin");
  };
  console.log(user);

  return (
    <div className="bg-white shadow-md border-b border-gray-200 relative">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex  sm:flex-row sm:items-center justify-between gap-4  ">
          <Link
            className="text-green-800 text-2xl  font-bold transition"
            to="/"
          >
            Todos.
          </Link>

          <div className="">
            {user ? (
              <div className="hidden  md:flex md:flex-wrap md:items-center md:gap-2 ">
                <img
                  src={
                    user.image
                      ? user.image.startsWith("http")
                        ? user.image // 1. If it's a direct Google URL, use it raw
                        : `${API_URL}/${user.image}` // 2. If it's a local upload filename, add backend API path
                      : photo // 3. If it's empty (""), use local fallback asset
                  }
                  crossOrigin="anonymous" // Allows public cross-origin images like Google CDN
                  referrerPolicy="no-referrer" // Prevents Google from blocking your localhost request
                  alt=""
                  className="w-10 h-10 rounded-full object-cover text-sm"
                />
                <div className="text-gray-700 font-semibold capitalize">
                  {user.name}
                </div>
                <button
                  onClick={handleLogout}
                  className=" bg-green-800 text-white px-4 py-2 rounded-xl transition hover:bg-green-800 cursor-pointer"
                >
                  Sign out{" "}
                </button>
              </div>
            ) : (
              <div className="hidden md:flex font-bold text-md">
                <Link to="/signup" className="mr-4">
                  Sign up
                </Link>
                <Link to="/signin">Sign in</Link>
              </div>
            )}
          </div>
          {/*mobile view */}
          <button
            className="md:hidden cursor-pointer"
            onClick={() => {
              setOpen(!open);
            }}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
          {open && (
            <div
              className="absolute top-full border bg-gray-50 w-80  shadow-xl  border-t
      border-gray-200 z-50 p-5 md:hidden right-0 rounded-xl backdrop-blur-md"
            >
              {user && (
                <div className="flex flex-col justify-center items-end gap-4 md:hidden">
                  <img
                    src={
                      user.image
                        ? user.image.startsWith("http")
                          ? user.image // 1. If it's a direct Google URL, use it raw
                          : `${API_URL}/${user.image}` // 2. If it's a local upload filename, add backend API path
                        : photo // 3. If it's empty (""), use local fallback asset
                    }
                    crossOrigin="anonymous" // Allows public cross-origin images like Google CDN
                    referrerPolicy="no-referrer" // Prevents Google from blocking your localhost request
                    alt=""
                    className="w-10 h-10 rounded-full object-cover text-sm"
                  />

                  <div className="text-gray-700 font-semibold capitalize text-sm md:text-base">
                    {user.name}
                  </div>
                  <button
                    onClick={handleLogout}
                    className=" bg-green-800 text-white px-4 py-2 md:px-4 md:py-2  rounded-xl transition hover:bg-green-800 cursor-pointer  md:text-base"
                  >
                    Sign out
                  </button>
                </div>
              )}
              {!user && (
                <div className="font-bold text-md flex flex-col gap-4 md:hidden">
                  <Link to="/signup" className="mr-4 hover:bg-green-800">
                    Sign up
                  </Link>
                  <Link to="/signin" className="  hover:bg-green-800">
                    Sign in
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
