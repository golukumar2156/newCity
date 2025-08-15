import React, { use } from "react";
import images from "../images/card.jpg";
import imagesa from "../images/elec.jpg";
import imagesb from "../images/water.avif";
import imagesc from "../images/garbage.jpg";
import { IoMdTrendingUp } from "react-icons/io";
function TrendingIssues() {
  return (
    <>
      <div className=" text-4xl font-bold ml-2 mt-25 lg:ml-15">
        Trending Issues
      </div>

      <div className="grid grid-cols-1 mt-2  xl:grid-cols-3 lg:grid-cols-3 gap-4 md:grid-cols-2 md:gap-x-5   lg:ml-3 xl:ml-10 lg:gap-x-3 xl:gap-x-3 ">
        {/* First Trending card open*/}
        <div
          className="w-132 border-2 border-gray-300 ml-2 md:ml-0.1 h-65 mt-5 rounded-2xl bg-gray-200 xl:w-[440px] lg:w-[310px] md:w-[365px] cursor-pointer
      transition delay-20 duration-420 ease-in-out hover:-translate-y-1.5 hover:scale-104 hover:border-green-200 shadow-md 
      "
        >
          <div className="relative">
            <img
              src={imagesc}
              alt="Description of image"
              className="h-[180px] w-full object-cover rounded-t-2xl"
            />
            <div className="absolute top-2 left-2 border rounded-2xl text-white font-bold text-sm px-2 py-1 bg-orange-300 hover:bg-blue-400">
              Electricity
            </div>
          </div>

          <div className="w-131 bg-white h-[76px]   rounded-b-2xl xl:w-109 lg:w-[306px] md:w-[360px]">
            <h1 className="pt-[15px] pl-[10px] font-bold text-shadow-black">
              Broken street light on Main St
            </h1>
            <div className="flex mt-[3px] ml-3 gap-4">
              <IoMdTrendingUp className="text-3xl text-blue-500 " />
              24
              <p className="border border-gray-300 rounded-2xl text-black pl-[8px] pt-[1.5px]  w-20 bg-gray-200">
                Verified
              </p>
            </div>
          </div>
        </div>
        {/* First Trending card closed*/}

        {/* Second Trending card open*/}
        <div
          className="w-132 border-2 border-gray-300 ml-2 md:ml-0.1 h-65 mt-5 rounded-2xl bg-gray-200 xl:w-[440px] lg:w-[310px] md:w-[365px] cursor-pointer
      transition delay-20 duration-420 ease-in-out hover:-translate-y-1.5 hover:scale-104 hover:border-green-200 shadow-md 
      "
        >
          <div className="relative">
            <img
              src={imagesa}
              alt="Description of image"
              className="h-[180px] w-full object-cover rounded-t-2xl"
            />
            <div className="absolute top-2 left-2 border rounded-2xl text-white font-bold text-sm px-2 py-1 bg-green-300 hover:bg-blue-400">
              Garbage
            </div>
          </div>

          <div className="w-131 bg-white h-[76px]   rounded-b-2xl xl:w-109 lg:w-[306px] md:w-[360px]">
            <h1 className="pt-[15px] pl-[10px] font-bold text-shadow-black">
              Garbage overflow near Central Park
            </h1>
            <div className="flex mt-[3px] ml-3 gap-4">
              <IoMdTrendingUp className="text-3xl text-blue-500 " />8
              <p className="border rounded-2xl border-gray-300 text-black pl-[8px] pt-[1.5px]  w-20 bg-gray-100">
                pending
              </p>
            </div>
          </div>
        </div>
        {/* Second Trending card closed*/}

        {/* Third Trending card open*/}
        <div
          className="w-132 border-2 border-gray-300 ml-2 md:ml-0.1 h-65 mt-5 rounded-2xl bg-gray-200 xl:w-[440px] lg:w-[310px] md:w-[365px] cursor-pointer
      transition delay-20 duration-420 ease-in-out hover:-translate-y-1.5 hover:scale-104 hover:border-green-200 shadow-md 
      "
        >
          <div className="relative">
            <img
              src={imagesb}
              alt="Description of image"
              className="h-[180px] w-full object-cover rounded-t-2xl"
            />
            <div className="absolute top-2 left-2 border rounded-2xl text-white font-bold text-sm px-2 py-1 bg-blue-300 hover:bg-blue-400">
              Water
            </div>
          </div>

          <div className="w-131 bg-white h-[76px]   rounded-b-2xl xl:w-109 lg:w-[306px] md:w-[360px]">
            <h1 className="pt-[15px] pl-[10px] font-bold text-shadow-black">
              Water leakage on Oak Avenue
            </h1>
            <div className="flex mt-[3px] ml-3 gap-4">
              <IoMdTrendingUp className="text-3xl text-blue-500 " />
              15
              <p className="border rounded-2xl border-gray-300 text-black pl-[3px] pt-[1.5px]  w-20 bg-gray-200">
                Complete
              </p>
            </div>
          </div>
        </div>
        {/* Third Trending card closed*/}

        {/* forth Trending card open*/}
        <div
          className="w-132 border-2 border-gray-300 ml-2 md:ml-0.1 h-65 mt-5 rounded-2xl bg-gray-200 xl:w-[440px] lg:w-[310px] md:w-[365px] cursor-pointer
      transition delay-20 duration-420 ease-in-out hover:-translate-y-1.5 hover:scale-104 hover:border-green-200 shadow-md lg:hidden xl:hidden md:block
      "
        >
          <div className="relative">
            <img
              src={imagesc}
              alt="Description of image"
              className="h-[170px] w-full object-cover rounded-t-2xl"
            />
            <div className="absolute top-2 left-2 border rounded-2xl text-white font-bold text-sm px-2 py-1 bg-gray-300 hover:bg-blue-400">
              Road
            </div>
          </div>

          <div className="w-131 bg-white h-[86px]   rounded-b-2xl xl:w-109 lg:w-[306px] md:w-[360px]">
            <h1 className="pt-[15px] pl-[10px] font-bold text-black">
              Broken street light on Main St
            </h1>
            <div className="flex mt-[10px] ml-3 gap-4">
              <IoMdTrendingUp className="text-3xl text-blue-500 " />
              24
              <p className="border rounded-2xl border-gray-300 text-black pl-[8px] pt-[1.5px]  w-20 bg-gray-300">
                Verified
              </p>
            </div>
          </div>
        </div>
        {/* forth Trending card closed*/}
      </div>
    </>
  );
}

export default TrendingIssues;
