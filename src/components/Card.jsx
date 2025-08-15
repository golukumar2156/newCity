import React from 'react'
import { IoMdTrendingUp } from "react-icons/io";
import { FaUserFriends } from "react-icons/fa";
import { FaRegCheckCircle } from "react-icons/fa";
import { MdOutlineAccessAlarm } from "react-icons/md";
function Card() {
  return (
   <div>
              <div className="grid grid-cols-2 ml-2 mr-3   gap-x-45 gap-y-10 lg:grid-cols-4 lg:gap-x-7 lg:ml-3 lg:mt-20 mt-12 xl:grid-cols-4 xl:gap-x-3 xl:ml-10 xl:mt-20
              md:grid-cols-2 md:gap-4 md:ml-2 md:mt-20
              ">
                 <div className="flex flex-col items-center justify-center bg-white border border-gray-400 rounded-xl  p-6 w-64   lg:w-[220px] xl:w-[335px] md:w-[370px]  cursor-pointer
                      transition delay-20 duration-420 ease-in-out hover:-translate-y-1.5 hover:scale-104 hover:border-green-400 shadow-md shadow-blue-400/50  
                 ">
                   <IoMdTrendingUp className="text-3xl text-blue-500 mb-2" />
                   <div className="text-2xl font-bold text-gray-900">1,234</div>
                   <div className="text-gray-500 text-sm">Issues Reported</div>
                 </div>
                 
                 <div className="flex flex-col items-center justify-center bg-white border border-gray-400 rounded-xl  p-6 w-63  lg:w-[220px] xl:w-[335px] md:w-[370px] cursor-pointer
                  transition delay-20 duration-420 ease-in-out hover:-translate-y-1.5 hover:scale-104 hover:border-green-400  shadow-md shadow-blue-400/50  
                 ">
                   <FaUserFriends  className="text-3xl text-blue-500 mb-2" />
                   <div className="text-2xl font-bold text-gray-900">856</div>
                   <div className="text-gray-500 text-sm">Active Users</div>
                 </div>

                 <div className="flex flex-col items-center justify-center bg-white border border-gray-400 rounded-xl p-6 w-64  lg:w-[220px] xl:w-[335px] md:w-[370px] cursor-pointer
                  transition delay-20 duration-420 ease-in-out hover:-translate-y-1.5 hover:scale-104 hover:border-green-400  shadow-md shadow-blue-400/50  
                 ">
                   <FaRegCheckCircle className="text-3xl text-blue-500 mb-2" />
                   <div className="text-2xl font-bold text-gray-900">892</div>
                   <div className="text-gray-500 text-sm">Issues Resolved</div>
                 </div>

                 <div className="flex flex-col items-center justify-center bg-white border border-gray-400 rounded-xl  p-6 w-63  lg:w-[220px] xl:w-[335px] md:md:w-[370px] cursor-pointer
                  transition delay-20 duration-420 ease-in-out hover:-translate-y-1.5 hover:scale-104 hover:border-green-400  shadow-md shadow-blue-400/50  
                 ">
                   <MdOutlineAccessAlarm className="text-3xl text-blue-500 mb-2" />
                   <div className="text-2xl font-bold text-gray-900">2.3 days</div>
                   <div className="text-gray-500 text-sm">Avg Response Time</div>
                 </div>
                 
               </div>
       </div>
  )
}

export default Card
