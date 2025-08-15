import { CiLocationOn, CiCamera } from "react-icons/ci";
import { NavLink, Link } from "react-router-dom";
import React from 'react'
import { useLocation } from "react-router-dom";

function Reporproble() {
    const location = useLocation();
     if (location.pathname === "/report") return null;
     if (location.pathname === "/admin") return null;
     if (location.pathname === "/issu") return null;
  return (
    <div>
        {/* Hero Section */}
      <div className="mt-25 text-center px-4 ">
        {/* Mobile */}
        <div className="text-[50px] font-bold pl-[17px] pb-1 w-[510px] lg:hidden md:hidden pt-5">
          Report Local Issues,
        </div>
        <h1 className="text-[48px] font-bold pl-[18px] w-[510px] text-blue-500 lg:hidden md:hidden">
          Make a Difference
        </h1>

        {/* md */}
        <h1 className="hidden md:block lg:hidden text-4xl md:text-6xl font-bold p-13 md:pb-[2px]">
          Report Local Issues,{" "}
          <span className="text-blue-500">Make a Difference</span>
        </h1>

        {/* Desktop */}
        <h1 className="hidden lg:block lg:text-[65px] md:text-6xl font-bold p-13">
          Report Local Issues,{" "}
          <span className="text-blue-500">
            Make a <br />
            Difference
          </span>
        </h1>

        <p className="hidden lg:block md:block text-gray-700 lg:text-[23px] max-w-2xl mx-auto p-1.5">
          Help improve your community by reporting civic issues. Upload photos,
          track progress, and see real change happen.
        </p>

        {/* mobile */}
        <div className="pl-[130px] w-[440px] text-[18px] text-black lg:hidden md:hidden pt-5">
          Help improve your community by
        </div>
        <h1 className="pl-[110px] w-[440px] text-[18px] text-black lg:hidden md:hidden">
          reporting civic issues. Upload photos,
        </h1>
        <h1 className="pl-[110px] w-[440px] text-black lg:hidden md:hidden">
          track progress, and see real change
        </h1>
        <h1 className="pl-[110px] w-[440px] text-black lg:hidden md:hidden">
          happen.
        </h1>
    

        <div className="flex flex-col lg:flex-row justify-center items-center gap-5 mt-6 ">
          {/* Desktop */}
          <Link
            to="/report"
            className="hidden lg:flex md:flex cursor-pointer items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg"
          >
            <CiCamera className="text-xl" /> Report a Problem
          </Link>
          <Link
            to="/issu"
            className="hidden lg:flex md:flex cursor-pointer items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg"
          >
            <CiLocationOn className="text-xl" /> View Issues
          </Link>

          {/* Mobile */}
          <Link
            to="/report"
            className="flex lg:hidden md:hidden cursor-pointer items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg ml-[140px]"
          >
            <CiCamera className="text-xl" /> Report a Problem
          </Link>
          <Link
            to="/issu"
            className="flex lg:hidden md:hidden cursor-pointer items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg ml-[140px]"
          >
            <CiLocationOn className="text-xl" /> View Issues
          </Link>
        </div>

         </div>
         {/* Hero Section closed*/}
    </div>
  )
}

export default Reporproble