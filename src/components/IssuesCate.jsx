import React from 'react'
import { FaTrashCan } from "react-icons/fa6";
import { FaHandHoldingWater } from "react-icons/fa";
import { FcElectricity } from "react-icons/fc";
import { FaRoad } from "react-icons/fa";
import { FaLightbulb } from "react-icons/fa6";
import { TbNotebook } from "react-icons/tb";
function IssuesCate() {
  return (
    <div>
        <div className='lg:text-center mt-12 text-4xl font-bold ml-3 lg:mt-20 md:text-center md:pt-5'>Issues Category</div>
           <div className="grid grid-cols-2 ml-2 mr-2 mt-6 gap-x-42 gap-y-10 md:gap-x-4 md:gap-y-6 lg:grid-cols-6 lg:gap-x-3 lg:ml-3 lg:mt-10 xl:grid-cols-6 xl:gap-x-2 xl:ml-11 xl:mt-10">
              <div className="flex flex-col items-center justify-center bg-white border border-gray-300 rounded-xl  p-6 w-64   lg:w-[150px] xl:w-[200px]  md:w-[370px]  cursor-pointer 
                   transition delay-100 duration-600 ease-in-out hover:-translate-y-1.5 hover:scale-95 hover:border-green-400  shadow-md shadow-blue-400/50  
              ">
               <div className='w-[80px]  h-[78px] bg-green-500 rounded-[40px]'> <FaTrashCan className="text-3xl text-blue-500 mb-2 ml-[25px] mt-[24px] " /></div>
                <div className=" text-black text-sm font-bold">Garbage</div>
              </div>
              
              <div className="flex flex-col items-center justify-center bg-white border  border-gray-300 rounded-xl  p-6 w-64  lg:w-[150px] xl:w-[200px] md:w-[370px] cursor-pointer
               transition delay-100 duration-600 ease-in-out hover:-translate-y-1.5 hover:scale-95 hover:border-green-400  shadow-md shadow-blue-400/50  
              ">
               <div className='w-[80px]  h-[78px] bg-blue-500 rounded-[40px]'> <FaHandHoldingWater className="text-3xl text-white mb-2 ml-[25px] mt-[24px] " /></div>
                <div className=" text-black text-sm font-bold">Water</div>
              </div>
              <div className="flex flex-col items-center justify-center bg-white border  border-gray-300 rounded-xl p-6 w-64  lg:w-[150px] xl:w-[200px] md:w-[370px]  cursor-pointer
               transition delay-100 duration-600 ease-in-out hover:-translate-y-1.5 hover:scale-95 hover:border-green-400  shadow-md shadow-blue-400/50  
              ">
               <div className='w-[80px]  h-[78px] bg-yellow-500 rounded-[40px]'> <FcElectricity className="text-3xl  mb-2 ml-[25px] mt-[24px] " /></div>
                <div className=" text-black text-sm font-bold">Electricity</div>
              </div>
              <div className="flex flex-col items-center justify-center bg-white border  border-gray-300 rounded-xl  p-6 w-64 lg:w-[150px] xl:w-[200px] md:w-[370px] cursor-pointer
               transition delay-100 duration-600 ease-in-out hover:-translate-y-1.5 hover:scale-95 hover:border-green-400  shadow-md shadow-blue-400/50  
              ">
                <div className='w-[80px]  h-[78px] bg-gray-500 rounded-[40px]'> <FaRoad className="text-3xl text-white mb-2 ml-[25px] mt-[24px] " /></div>
                 <div className=" text-black text-sm font-bold">Road</div>
              </div>

               <div className="flex flex-col items-center justify-center bg-white border  border-gray-300 rounded-xl  p-6 w-64 lg:w-[150px] xl:w-[200px] md:w-[370px] cursor-pointer
               transition delay-100 duration-600 ease-in-out hover:-translate-y-1.5 hover:scale-95 hover:border-green-400  shadow-md shadow-blue-400/50  
              ">
                <div className='w-[80px]  h-[78px] bg-orange-500 rounded-[40px]'> <FaLightbulb  className="text-3xl text-white mb-2 ml-[25px] mt-[24px] " /></div>
                 <div className=" text-black text-sm font-bold">Street Lights</div>
              </div>

               <div className="flex flex-col items-center justify-center bg-white border  border-gray-300 rounded-xl  p-6 w-64 lg:w-[150px] xl:w-[200px] md:w-[370px] cursor-pointer
               transition delay-100 duration-600 ease-in-out hover:-translate-y-1.5 hover:scale-95 hover:border-green-400  shadow-md shadow-blue-400/50  
              ">
                <div className='w-[80px]  h-[78px] bg-purple-500 rounded-[40px]'> <TbNotebook className="text-3xl text-white mb-2 ml-[25px] mt-[24px] " /></div>
                 <div className=" text-sm font-bold text-black">Others</div>
              </div>
            </div>
    </div>
  )
}

export default IssuesCate