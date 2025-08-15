import React from "react";
import { BsLightningCharge } from "react-icons/bs";
import { useLocation } from "react-router-dom";
function Footer() {
  const location = useLocation();
  if (location.pathname === "/report") return null;
     if (location.pathname === "/report") return null;
     if (location.pathname === "/admin") return null;
     if (location.pathname === "/issu") return null;
  return (
    <div>
      <div className="bg-gradient-to-r from-blue-600 to bg-purple-500 h-[550px] mt-10 ml-2 w-[530px] rounded-3xl lg:h-[300px] xl:h-[300px] xl:w-[1436px] lg:w-[985px] lg:ml-3 xl:ml-11 lg:pt-8 md:w-[750px] md:h-[350px] ">
        {/*Mobile */}
        <h1 className="block lg:hidden md:hidden text-5xl pt-19 text-center font-bold mb-6 leading-tight text-white ">
          Ready to Make a <br />
          <p> Difference?</p>
        </h1>

        {/* Desktop */}
        <h1 className="hidden md:block md:pt-10 text-3xl font-bold p-6 text-white text-center leading-tight">
          Ready to Make a Difference?
        </h1>
        {/*Mobile */}
        <p className="block w-full text-center lg:hidden xl:hidden md:hidden text-[30px] lg:text-2xl font-medium text-gray-200 mb-6 mt-12 ">
          Join thousands of citizens working <br />
          together to improve our community
        </p>

        {/* deskTop*/}
        <p className="hidden md:block text-lg font-semibold text-center text-gray-200 mb-6">
          Join thousands of citizens working together to improve our community
        </p>
        <button
          className="flex items-center justify-center gap-2 bg-white font-semibold text-black text-lg lg:text-sm cursor-pointer 
  w-[300px] h-[60px] px-6 py-4 rounded-2xl 
  ml-[130px] mt-[70px] 
  md:w-[280px] md:h-[40px] md:px-4 md:ml-[200px] md:mt-[40px]
  xl:w-[280px] xl:h-10 xl:ml-[540px] xl:mt-10  lg:w-[280px] lg:h-10 lg:ml-[340px] lg:mt-10
  hover:bg-gray-300 transition"
        >
          <BsLightningCharge />
          Report Your First Issue
        </button>
      </div>

      <h1 className="pt-10"></h1>
    </div>
  );
}

export default Footer;
