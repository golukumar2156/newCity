import React from "react";
import imagesa from "../images/elec.jpg";
import imagesb from "../images/water.avif";
import imagesc from "../images/garbage.jpg";
import {
  BsArrowUpRight,
  BsClock,
  BsCheck2Circle,
  BsPeopleFill,
} from "react-icons/bs";
import { useLocation } from "react-router-dom";
import Card from "../images/card.jpg";
function Admin() {
  return (
    <div className="px-2 py-6 sm:px-4 md:px-8 xl:px-0 bg-gray-50 min-h-screen w-full">
      <div className="max-w-7xl mx-auto">
        <div className="mt-6 sm:mt-10">
          <div className="font-bold text-2xl mt-[70px] sm:text-3xl xl:mt-[60px] xl:ml-0">
            Admin Dashboard
          </div>
          <div className="mt-2 text-base sm:text-lg text-gray-700">
            Manage and track civic issues reported by citizens
          </div>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-12 w-full">
          <div className="border border-gray-300 rounded-lg shadow-sm p-5 flex items-center justify-between bg-white w-full">
            <div>
              <div className="font-medium text-2xl sm:text-3xl">1,234</div>
              <div className="text-gray-600 w-auto pt-[5px] whitespace-nowrap">
                Total Issues
              </div>
            </div>
            <BsArrowUpRight className="text-blue-500 text-4xl sm:text-6xl md:text-7xl lg:text-5xl xl:text-5xl" />
          </div>
          <div className="border border-gray-300 rounded-lg shadow-sm p-5 flex items-center justify-between bg-white w-full">
            <div>
              <div className="font-medium text-2xl sm:text-3xl">45</div>
              <div className="text-gray-600 w-auto sm:w-[130px] pt-[5px] whitespace-nowrap">
                Pending Review
              </div>
            </div>
            <BsClock className="text-orange-500 text-5xl pb-4 sm:text-6xl md:text-7xl lg:text-5xl xl:text-5xl" />
          </div>
          <div className="border border-gray-300 rounded-lg shadow-sm p-5 flex items-center justify-between bg-white w-full">
            <div>
              <div className="font-medium text-2xl sm:text-3xl">892</div>
              <div className="text-gray-600 w-auto pt-[5px] whitespace-nowrap">
                Verified Issues
              </div>
            </div>
            <BsCheck2Circle className="text-green-500 text-4xl sm:text-6xl md:text-7xl lg:text-5xl xl:text-5xl" />
          </div>
          <div className="border border-gray-300 rounded-lg shadow-sm p-5 flex items-center justify-between bg-white w-full">
            <div>
              <div className="font-medium text-2xl sm:text-3xl">856</div>
              <div className="text-gray-600 w-auto  pt-[5px] text-base sm:text-lg whitespace-nowrap">
                Active Users
              </div>
            </div>
            <BsPeopleFill className="text-blue-500 text-4xl sm:text-6xl md:text-7xl lg:text-5xl xl:text-5xl" />
          </div>
        </div>
        <div className="xl:blok md:block hidden w-full bg-gray-300 h-auto rounded-md">
          <ul className="flex flex-wrap  justify-center items-center w-full gap-2 sm:gap-4 md:gap-6 mt-6 text-gray-500 text-base sm:text-lg font-medium px-2 py-2">
            <li className="flex-1 duration-500 cursor-pointer min-w-[120px] max-w-xs text-center  hover:border-gray-200 px-2 py-1 hover:bg-gray-200 rounded">
              Pending Review
            </li>
            <li className="flex-1 duration-500 cursor-pointer min-w-[120px] max-w-xs text-center  hover:border-gray-200 px-2 py-1 hover:bg-gray-200 rounded">
              Verified Issue
            </li>
            <li className="flex-1 duration-500 cursor-pointer min-w-[120px] max-w-xs text-center  hover:border-gray-200 px-2 py-1 hover:bg-gray-200 rounded">
              Completed
            </li>
            <li className="flex-1  duration-500 cursor-pointer min-w-[120px] max-w-xs text-center  hover:border-gray-200 px-2 py-1 hover:bg-gray-200 rounded">
              Analytics
            </li>
          </ul>
        </div>
        {/* mobile responsive */}
        <div className=" md:hidden w-full bg-gray-300 h-[30px] rounded-md">
          <ul className=" grid grid-cols-4 pt-[3px]  items-center w-full gap-1 sm:gap-4 md:gap-6 mt-6 text-gray-500 text-base sm:text-lg font-medium">
            <li className="flex-1 duration-500 pl-[12px] cursor-pointer min-w-[86px] text-[10px]   px-1 py-1 hover:bg-gray-200 rounded">
              Pending Review
            </li>
            <li className="flex-1 duration-500 cursor-pointer min-w-[68px] text-[10px] text-center   px-1 py-1  hover:bg-gray-200 rounded">
              Verified Issue
            </li>
            <li className="flex-1 duration-500 cursor-pointer min-w-[72px] text-[10px] text-center  px-1 py-1 hover:bg-gray-200 rounded">
              Completed
            </li>
            <li className="flex-1  duration-500  pl-[15px] cursor-pointer min-w-[72px] text-[10px] text-center   px-1 py-1 hover:bg-gray-200 rounded ">
              Analytics
            </li>
          </ul>
        </div>
        {/* mobile responsive closed */}

        {/* Search and Filter */}
        <div className="border border-gray-300 rounded-lg bg-white mt-10 px-4 py-3 flex flex-col gap-3 md:flex-row md:items-center md:gap-6 w-full">
          <input
            type="text"
            id="name"
            placeholder="Enter your issue"
            required
            className="flex-1 border border-gray-200 rounded-md px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <select
            name="All categories"
            className="border border-gray-200 rounded-md px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="Electricity">Electricity</option>
            <option value="Garbage">Garbage</option>
            <option value="Water">Water</option>
            <option value="Road">Road</option>
          </select>
        </div>

        {/* Issue Cards */}
        <div
          className="
          grid 
          grid-cols-1 
          md:grid-cols-1
          gap-8 
          mt-10 
          w-full
        "
        >
          {/* Card 1 */}
          <div
            className="
            border border-gray-300 rounded-lg bg-white flex flex-col h-full 
            p-4 gap-4 shadow-sm 
            w-full 
            xl:flex-row xl:items-center 
            xl:min-h-[110px] 
            xl:py-3
          "
          >
            <div
              className="w-full h-30 p-5 md:h-50 lg:h-65 rounded-md flex-shrink-0 mx-auto sm:mx-0 xl:mx-0 xl:w-18 xl:h-21"
              style={{
                backgroundImage: `url(${imagesa})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundColor: "#7dd3fc", // fallback sky-300
              }}
            />
            <div className="flex-1">
              <div className="font-semibold text-lg xl:text-base">
                Broken street light on Main St
                <span className="inline-block rounded-full px-3 py-1 ml-3 text-sm font-medium bg-yellow-200">
                  Electricity
                </span>
                <span className="inline-block rounded-full px-3 py-1 ml-2 text-sm font-medium bg-orange-300">
                  High priority
                </span>
              </div>
              <div className="text-gray-600 text-sm mt-1">
                Reported by: John Doe
                <br />
                Location: Main Street, Downtown
                <br />
                Time: 2 hours ago
              </div>
            </div>
            <div className="flex flex-col gap-2 w-full sm:w-auto xl:ml-6 xl:w-auto">
              <button className="bg-green-500 hover:bg-green-600 text-white font-bold rounded px-4 py-2 transition">
                Verify
              </button>
              <button className="bg-violet-500 hover:bg-violet-600 text-white font-bold rounded px-4 py-2 transition">
                Assign
              </button>
              <button className="bg-violet-500 hover:bg-violet-600 text-white font-bold rounded px-4 py-2 transition">
                View Details
              </button>
              <button className="bg-red-500 hover:bg-red-600 text-white font-bold rounded px-4 py-2 transition">
                Reject
              </button>
            </div>
          </div>
          {/* Card 2 */}
          <div
            className="
            border border-gray-300 rounded-lg bg-white flex flex-col h-full 
            p-4 gap-4 shadow-sm 
            w-full 
            xl:flex-row xl:items-center 
            xl:min-h-[110px] 
            xl:py-3
          "
          >
            <div
              className="w-full h-30 p-5 md:h-50 lg:h-65 rounded-md flex-shrink-0 mx-auto sm:mx-0 xl:mx-0 xl:w-18 xl:h-21"
              style={{
                backgroundImage: `url(${imagesb})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundColor: "#7dd3fc",
              }}
            />
            <div className="flex-1">
              <div className="font-semibold text-lg xl:text-base">
                Garbage overflow near Central Park
                <span className="inline-block rounded-full px-3 py-1 ml-3 text-sm font-medium bg-yellow-200">
                  Garbage
                </span>
                <span className="inline-block rounded-full px-3 py-1 ml-2 text-sm font-medium bg-orange-300">
                  Medium priority
                </span>
              </div>
              <div className="text-gray-600 text-sm mt-1">
                Reported by: Jane Smith
                <br />
                Location: Central Park Area
                <br />
                Time: 4 hours ago
              </div>
            </div>
            <div className="flex flex-col gap-2 w-full sm:w-auto xl:ml-6 xl:w-auto">
              <button className="bg-green-500 hover:bg-green-600 text-white font-bold rounded px-4 py-2 transition">
                Verify
              </button>
              <button className="bg-violet-500 hover:bg-violet-600 text-white font-bold rounded px-4 py-2 transition">
                Assign
              </button>
              <button className="bg-violet-500 hover:bg-violet-600 text-white font-bold rounded px-4 py-2 transition">
                View Details
              </button>
              <button className="bg-red-500 hover:bg-red-600 text-white font-bold rounded px-4 py-2 transition">
                Reject
              </button>
            </div>
          </div>
          {/* Card 3 */}
          <div
            className="
            border border-gray-300 rounded-lg bg-white flex flex-col h-full 
            p-4 gap-4 shadow-sm 
            w-full 
            xl:flex-row xl:items-center 
            xl:min-h-[110px] 
            xl:py-3
          "
          >
            <div
              className="w-full h-30 p-5 md:h-50 lg:h-65 rounded-md flex-shrink-0 mx-auto sm:mx-0 xl:mx-0 xl:w-18 xl:h-21"
              style={{
                backgroundImage: `url(${imagesc})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundColor: "#7dd3fc",
              }}
            />
            <div className="flex-1">
              <div className="font-semibold text-lg xl:text-base">
                Water leakage on Oak Avenue
                <span className="inline-block rounded-full px-3 py-1 ml-3 text-sm font-medium bg-yellow-200">
                  Water
                </span>
                <span className="inline-block rounded-full px-3 py-1 ml-2 text-sm font-medium bg-orange-300">
                  High priority
                </span>
              </div>
              <div className="text-gray-600 text-sm mt-1">
                Reported by: Mike Johnson
                <br />
                Location: Oak Avenue, Residential
                <br />
                Time: 6 hours ago
              </div>
            </div>
            <div className="flex flex-col gap-2 w-full sm:w-auto xl:ml-6 xl:w-auto">
              <button className="bg-green-500 hover:bg-green-600 text-white font-bold rounded px-4 py-2 transition">
                Verify
              </button>
              <button className="bg-violet-500 hover:bg-violet-600 text-white font-bold rounded px-4 py-2 transition">
                Assign
              </button>
              <button className="bg-violet-500 hover:bg-violet-600 text-white font-bold rounded px-4 py-2 transition">
                View Details
              </button>
              <button className="bg-red-500 hover:bg-red-600 text-white font-bold rounded px-4 py-2 transition">
                Reject
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Admin;
