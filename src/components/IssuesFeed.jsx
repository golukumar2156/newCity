import React from 'react'
import images from "../images/card.jpg";
import imagesa from "../images/elec.jpg";
import imagesb from "../images/water.avif";
import imagesc from "../images/garbage.jpg";
import { IoMdTrendingUp } from "react-icons/io";
function IssuesFeed() {
  return (
    <>
      <div className="mt-8 mb-5 sm:mt-12 px-2 sm:px-4 md:px-8 xl:px-0 max-w-7xl mx-auto">
        <div className="mb-4 flex justify-between items-center sm:mt-20 mt-[80px]">
          <div className="font-bold text-3xl sm:text-3xl  ">
            Issues Feed
          </div>
          <div className="pt-[20px]    ">
            <button className='bg-blue-500 cursor-pointer rounded-md w-[90px] h-[30px] font-bold pl-[6px] text-[19px]'>Report</button>
          </div>
        </div>
        <div className=" text-base sm:text-lg text-gray-700 w-[230px] xl:w-full lg:w-full md:w-full ">
            Browse and track reported issues in your area
          </div>
        {/* Search and Filter */}
        <div className="border border-gray-300 rounded-lg bg-white mt-6 px-4 py-3 flex flex-col gap-3 md:flex-row md:items-center md:gap-6 :w-full  md:h-[100px] h-[160px]">
          <input
            type="text"
            id="name"
            placeholder="Enter your issue"
            required
            
            className="flex border border-gray-200 rounded-md md:px-5 md:py-4 text-base focus:outline-none focus:ring-2 focus:ring-blue-400 md:w-[440px] w-full"
          />
          <select
            name="category"
            className="border cursor-pointer border-gray-200 rounded-md md:px-5 md:py-4 text-base focus:outline-none focus:ring-2 focus:ring-blue-400 md:w-[250px] w-full"
          >
            <option value="Electricity">Electricity</option>
            <option value="Garbage">Garbage</option>
            <option value="Water">Water</option>
            <option value="Road">Road</option>
          </select>
          <select
            name="status"
            className="border cursor-pointer border-gray-200 rounded-md md:px-5 md:py-4 text-base focus:outline-none focus:ring-2 focus:ring-blue-400  md:w-[250px] w-full"
          >
            <option value="Verified">Verified</option>
            <option value="Pending">Pending</option>
            <option value="Complete">Complete</option>
          </select>
          <select
            name="sort"
            className="border cursor-pointer border-gray-200 rounded-md md:px-5 md:py-4 text-base focus:outline-none focus:ring-2 focus:ring-blue-400  md:w-[250px] w-full"
          >
            <option value="Latest">Latest</option>
            <option value="Trending">Trending</option>
          </select>
        </div>

        {/* Responsive Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-5 mt-8">
          {/* Card 1 */}
          <div className="border-2 border-gray-300 rounded-2xl bg-gray-200 shadow-md hover:border-green-200 transition-all duration-300 cursor-pointer flex flex-col">
            <div className="relative">
              <img
                src={imagesa}
                alt="Electricity Issue"
                className="h-44 w-full object-cover rounded-t-2xl"
              />
              <div className="absolute top-2 left-2 border rounded-2xl text-white font-bold text-sm px-2 py-1 bg-orange-300 hover:bg-blue-400 transition-colors duration-200">
                Electricity
              </div>
            </div>
            <div className="bg-white rounded-b-2xl p-3 flex flex-col justify-between flex-1">
              <h1 className="font-bold mb-2 text-base sm:text-lg">
                Broken street light on Main St
              </h1>
              <div className="flex items-center gap-3">
                <IoMdTrendingUp className="text-2xl sm:text-3xl text-blue-500" />
                <span className="font-semibold">24</span>
                <span className="border border-gray-300 rounded-2xl text-black px-3 py-1 bg-gray-200 text-xs">
                  Verified
                </span>
              </div>
            </div>
          </div>
          {/* Card 2 */}
          <div className="border-2 border-gray-300 rounded-2xl bg-gray-200 shadow-md hover:border-green-200 transition-all duration-300 cursor-pointer flex flex-col">
            <div className="relative">
              <img
                src={imagesb}
                alt="Garbage Issue"
                className="h-44 w-full object-cover rounded-t-2xl"
              />
              <div className="absolute top-2 left-2 border rounded-2xl text-white font-bold text-sm px-2 py-1 bg-green-300 hover:bg-blue-400 transition-colors duration-200">
                Garbage
              </div>
            </div>
            <div className="bg-white rounded-b-2xl p-3 flex flex-col justify-between flex-1">
              <h1 className="font-bold mb-2 text-base sm:text-lg">
                Garbage overflow near Central Park
              </h1>
              <div className="flex items-center gap-3">
                <IoMdTrendingUp className="text-2xl sm:text-3xl text-blue-500" />
                <span className="font-semibold">8</span>
                <span className="border border-gray-300 rounded-2xl text-black px-3 py-1 bg-gray-100 text-xs">
                  Pending
                </span>
              </div>
            </div>
          </div>
          {/* Card 3 */}
          <div className="border-2 border-gray-300 rounded-2xl bg-gray-200 shadow-md hover:border-green-200 transition-all duration-300 cursor-pointer flex flex-col">
            <div className="relative">
              <img
                src={imagesc}
                alt="Water Issue"
                className="h-44 w-full object-cover rounded-t-2xl"
              />
              <div className="absolute top-2 left-2 border rounded-2xl text-white font-bold text-sm px-2 py-1 bg-blue-300 hover:bg-blue-400 transition-colors duration-200">
                Water
              </div>
            </div>
            <div className="bg-white rounded-b-2xl p-3 flex flex-col justify-between flex-1">
              <h1 className="font-bold mb-2 text-base sm:text-lg">
                Water leakage on Oak Avenue
              </h1>
              <div className="flex items-center gap-3">
                <IoMdTrendingUp className="text-2xl sm:text-3xl text-blue-500" />
                <span className="font-semibold">15</span>
                <span className="border border-gray-300 rounded-2xl text-black px-3 py-1 bg-gray-200 text-xs">
                  Complete
                </span>
              </div>
            </div>
          </div>
          {/* Card 4 */}
          <div className="border-2 border-gray-300 rounded-2xl bg-gray-200 shadow-md hover:border-green-200 transition-all duration-300 cursor-pointer flex flex-col">
            <div className="relative">
              <img
                src={imagesc}
                alt="Road Issue"
                className="h-44 w-full object-cover rounded-t-2xl"
              />
              <div className="absolute top-2 left-2 border rounded-2xl text-white font-bold text-sm px-2 py-1 bg-gray-300 hover:bg-blue-400 transition-colors duration-200">
                Road
              </div>
            </div>
            <div className="bg-white rounded-b-2xl p-3 flex flex-col justify-between flex-1">
              <h1 className="font-bold mb-2 text-base sm:text-lg">
                Broken street light on Main St
              </h1>
              <div className="flex items-center gap-3">
                <IoMdTrendingUp className="text-2xl sm:text-3xl text-blue-500" />
                <span className="font-semibold">24</span>
                <span className="border border-gray-300 rounded-2xl text-black px-3 py-1 bg-gray-300 text-xs">
                  Verified
                </span>
              </div>
            </div>
          </div>
          {/* Card 5 */}
          <div className="border-2 border-gray-300 rounded-2xl bg-gray-200 shadow-md hover:border-green-200 transition-all duration-300 cursor-pointer flex flex-col">
            <div className="relative">
              <img
                src={imagesc}
                alt="Road Issue"
                className="h-44 w-full object-cover rounded-t-2xl"
              />
              <div className="absolute top-2 left-2 border rounded-2xl text-white font-bold text-sm px-2 py-1 bg-gray-300 hover:bg-blue-400 transition-colors duration-200">
                Road
              </div>
            </div>
            <div className="bg-white rounded-b-2xl p-3 flex flex-col justify-between flex-1">
              <h1 className="font-bold mb-2 text-base sm:text-lg">
                Broken street light on Main St
              </h1>
              <div className="flex items-center gap-3">
                <IoMdTrendingUp className="text-2xl sm:text-3xl text-blue-500" />
                <span className="font-semibold">24</span>
                <span className="border border-gray-300 rounded-2xl text-black px-3 py-1 bg-gray-300 text-xs">
                  Verified
                </span>
              </div>
            </div>
          </div>
          {/* Card 6 */}
          <div className="border-2 border-gray-300 rounded-2xl bg-gray-200 shadow-md hover:border-green-200 transition-all duration-300 cursor-pointer flex flex-col">
            <div className="relative">
              <img
                src={imagesb}
                alt="Road Issue"
                className="h-44 w-full object-cover rounded-t-2xl"
              />
              <div className="absolute top-2 left-2 border rounded-2xl text-white font-bold text-sm px-2 py-1 bg-gray-300 hover:bg-blue-400 transition-colors duration-200">
                Road
              </div>
            </div>
            <div className="bg-white rounded-b-2xl p-3 flex flex-col justify-between flex-1">
              <h1 className="font-bold mb-2 text-base sm:text-lg">
                Broken street light on Main St
              </h1>
              <div className="flex items-center gap-3">
                <IoMdTrendingUp className="text-2xl sm:text-3xl text-blue-500" />
                <span className="font-semibold">24</span>
                <span className="border border-gray-300 rounded-2xl text-black px-3 py-1 bg-gray-300 text-xs">
                  Verified
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default IssuesFeed;