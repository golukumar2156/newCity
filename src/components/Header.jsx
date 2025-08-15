import React, { useState } from "react";
import { MdMenu, MdUpload } from "react-icons/md";
import { FaRegClosedCaptioning, FaHome } from "react-icons/fa";
import { TbMenuDeep } from "react-icons/tb";
import { IoSettingsOutline } from "react-icons/io5";
import { CiLocationOn } from "react-icons/ci";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Reporproble from "./Reporproble";
// inside component

function Header() {
 const [toggle,setToggle]=useState(false);
  const navigate = useNavigate();
  return (
    <>
      {/* Navbar */}
      <div className="fixed top-0 w-full z-50 bg-[#fcffffd6] border border-blue-200">
        <div className="max-w-[1400px] py-3 flex justify-between items-center mx-auto">
          <div className="flex gap-2 text-xl font-bold m-1">
            <CiLocationOn className="text-3xl text-blue-800" />
            CivicReport
          </div>

          {/* Desktop menu */}
          <ul className="hidden md:flex gap-8 items-center mr-4">
            <li className="flex items-center gap-1 cursor-pointer">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `flex items-center gap-1  w-[85px] h-[40px] rounded-[10px] transition-all duration-500 ease-in-out  ${
                    isActive ? "  bg-blue-200 font-bold " : ""
                  }`
                }
              >
                <FaHome className="text-xl" /> Home
              </NavLink>
            </li>

            <li className="flex items-center gap-1 cursor-pointer">
              <NavLink
                to="/report"
                className={({ isActive }) =>
                  `flex items-center gap-1  w-[130px] h-[40px] rounded-[10px] transition-all duration-500 ease-in-out  ${
                    isActive ? "  bg-blue-200 font-bold " : ""
                  }`
                }
              >
                <MdUpload className="text-xl" /> Report Issue
              </NavLink>
            </li>

            <li className="flex items-center gap-1 cursor-pointer">
              <NavLink
                to="/issu"
                className={({ isActive }) =>
                  `flex items-center gap-1  w-[130px] h-[40px] rounded-[10px] transition-all duration-500 ease-in-out  ${
                    isActive ? "  bg-blue-200 font-bold " : ""
                  }`
                }
              >
                <TbMenuDeep className="text-xl" /> Issue Feed
              </NavLink>
            </li>

            <li className="flex items-center gap-1 cursor-pointer">
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `flex items-center gap-1  w-[80px] h-[40px] rounded-[10px] transition-all duration-500 ease-in-out  ${
                    isActive ? "  bg-blue-200 font-bold " : ""
                  }`
                }
              >
                <IoSettingsOutline className="text-xl" /> Admin
              </NavLink>
            </li>
          </ul>

          {/* Mobile toggle */}
          <div className="md:hidden block">
            {toggle ? (
              <FaRegClosedCaptioning
                onClick={() => setToggle(!toggle)}
                className="text-3xl cursor-pointer"
              />
            ) : (
              <MdMenu
                onClick={() => setToggle(!toggle)}
                className="text-3xl cursor-pointer"
              />
            )}
          </div>
        </div>

        {/* Mobile menu */}
        <ul
          className={`fixed bg-blue-200 top-[60px] w-[60%] h-full rounded-xl text-gray-800 font-semibold 
  duration-500 z-50 ${toggle ? "left-0" : "left-[-100%]"}`}
        >
          <li
            className="p-4 flex items-center gap-2 cursor-pointer"
            onClick={() => {
              navigate("/");
              setToggle(false);
            }}
          >
            <FaHome className="text-xl" /> Home
          </li>

          <li
            className="p-4 flex items-center gap-2 cursor-pointer"
            onClick={() => {
              navigate("/report");
              setToggle(false);
            }}
          >
            <MdUpload className="text-xl" /> Report Issue
          </li>

          <li
            className="p-4 flex items-center gap-2 cursor-pointer"
            onClick={() => {
              navigate("/issu");
              setToggle(false);
            }}
          >
            <TbMenuDeep className="text-xl" /> Issue Feed
          </li>

          <li
            className="p-4 flex items-center gap-2 cursor-pointer"
            onClick={() => {
              navigate("/admin");
              setToggle(false);
            }}
          >
            <IoSettingsOutline className="text-xl" /> Admin
          </li>
        </ul>
      </div>

      <Reporproble/>
    </>
  );
}

export default Header;
