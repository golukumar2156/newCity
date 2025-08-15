import React, { useState } from "react";
import { LuShare } from "react-icons/lu";
import { IoCameraOutline } from "react-icons/io5";

function Reportissues() {
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="px-4 py-8">
      <h1 className="text-3xl md:text-4xl text-center font-bold mt-20">
        Report an Issue
      </h1>
      <p className="text-center text-base md:text-lg mt-2">
        Help improve your community by reporting local problems
      </p>

      <div className="bg-white border border-gray-200 rounded-xl mt-6 max-w-3xl mx-auto p-4 sm:p-6 shadow-sm">
        {/* Upload Section */}
        <h1 className="text-xl font-bold flex items-center gap-2 mb-2">
          <IoCameraOutline className="text-2xl" />
          Upload Issue Photo
        </h1>
        <p className="text-sm mb-2">* Photo of the Issue</p>

        <div className="border-2 border-dashed border-gray-300 rounded-xl h-48 flex flex-col justify-center items-center text-center mb-4 overflow-hidden">
          {preview ? (
            <img src={preview} alt="Preview" className="w-full h-[140px] object-cover rounded-md" />
          ) : (
            <>
              <LuShare className="text-4xl text-gray-300 mb-2" />
              <p className="text-gray-500">Click to upload or drag and drop</p>
            </>
          )}

          <input
            type="file"
            id="fileUpload"
            className="hidden"
            accept="image/*"
            onChange={handleFileChange}
          />
          <label
            htmlFor="fileUpload"
            className="cursor-pointer mt-1 px-4 py-2 text-sm text-black border border-gray-300 rounded-md hover:bg-gray-200 bg-white"
          >
            Upload File
          </label>
        </div>

        {/* Location Input */}
        <div className="mt-6">
          <h2 className="text-base font-semibold mb-2">
            Location <span className="text-red-500">*</span>
          </h2>
          <input
            type="text"
            id="gps"
            placeholder="Enter location or use GPS"
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Description */}
        <div className="mt-6">
          <h2 className="text-base font-semibold mb-2">
            Description <span className="text-gray-500 text-sm">(optional)</span>
          </h2>
          <textarea
            placeholder="Add additional details about the issue..."
            rows="4"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
          ></textarea>
        </div>

        {/* Submit Button */}
        <div className="mt-6">
          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-all duration-200 shadow-md cursor-pointer"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

export default Reportissues;
