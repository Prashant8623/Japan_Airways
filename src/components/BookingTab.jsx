import React, { useState } from "react";
import { FaPlane, FaGlobe, FaChevronDown } from "react-icons/fa";
import BookingForm from "./BookingForm";

const BookingTab = () => {
  const [mainTab, setMainTab] = useState("Domestic");
  const [subTab, setSubTab] = useState("Flights");
  const [showFullForm, setShowFullForm] = useState(false);

  return (
    <>
      {/* Overlay Form */}
      {showFullForm && (
        <div className="fixed inset-0 bg-white bg-opacity-50 z-[1000] flex items-center justify-center">
          <div className="bg-white rounded-xl p-6 w-full max-w-4xl relative">
            <button
              onClick={() => setShowFullForm(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-lg font-bold"
            >
              ✕
            </button>
            <BookingForm onClose={() => setShowFullForm(false)} />
          </div>
        </div>
      )}

      {/* Tabs Container */}
      {/* Tabs Container */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-[80%] w-[85%] md:w-[70%] lg:w-[65%] bg-white rounded-xl overflow-hidden min-h-[320px]"
        style={{
          zIndex: 900,
          boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        }}
      >
        {/* Main Tabs */}
        <div className="flex border-b border-gray-200 text-sm md:text-base">
          {[
            { label: "Domestic", icon: <FaPlane /> },
            { label: "International", icon: <FaGlobe /> },
          ].map((tab) => (
            <button
              key={tab.label}
              onClick={() => {
                setMainTab(tab.label);
                setSubTab("Flights");
                setShowFullForm(false);
              }}
              className={`flex-1 py-3 md:py-4 flex items-center justify-center gap-2 font-medium transition-colors duration-200 ${
                mainTab === tab.label
                  ? "bg-white text-red-600 border-t-4 border-red-600"
                  : "bg-gray-50 text-gray-600 border-t-4 border-transparent hover:text-red-600"
              }`}
            >
              <span
                className={`${
                  mainTab === tab.label ? "text-red-500" : "text-gray-400"
                }`}
              >
                {tab.icon}
              </span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Sub Tabs */}
        <div className="flex justify-center mt-2 md:mt-4 border-b border-gray-300">
          {["Flights", "Award Tickets"].map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setSubTab(tab);
                setShowFullForm(false);
              }}
              className={`px-4 md:px-6 py-2 text-xs md:text-sm font-medium transition-all duration-200 ${
                subTab === tab
                  ? "text-red-600 border-b-2 border-red-600"
                  : "text-gray-500 border-b-2 border-transparent hover:text-red-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-4 md:p-6">
          {subTab === "Flights" && (
            <div className="flex flex-col md:flex-row gap-4 w-full max-w-4xl mx-auto items-center">
              {/* From */}
              <div className="relative flex-1 shadow-md rounded-lg max-w-sm">
                <img
                  src="https://www.jal.co.jp/jp/ja/commonY20/img_sites/icon_rsv_mdl_departure.svg"
                  alt="Departure Icon"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5"
                />
                <input
                  type="text"
                  placeholder="Select an airport/city"
                  className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              {/* To + Dropdown */}
              <div className="relative flex-1 flex items-center shadow-md rounded-lg max-w-sm">
                <div className="relative flex-1">
                  <img
                    src="https://www.jal.co.jp/jp/ja/commonY20/img_sites/icon_rsv_mdl_arrival.svg"
                    alt="Arrival Icon"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5"
                  />
                  <input
                    type="text"
                    placeholder="Select an airport/city"
                    className="w-full border border-gray-300 rounded-lg pl-10 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                  />
                </div>
                <button
                  onClick={() => setShowFullForm(true)}
                  className="ml-2 border border-red-500 text-red-500 p-2 rounded-full hover:bg-red-50 transition-colors duration-200"
                >
                  <FaChevronDown />
                </button>
              </div>
            </div>
          )}

          {subTab === "Award Tickets" && (
            <div className="flex justify-center">
              <button className="border border-red-500 text-red-500 px-4 md:px-5 py-2 rounded-full flex items-center gap-2 text-xs md:text-sm hover:bg-red-50 transition-colors duration-200">
                Award Tickets menu <FaChevronDown className="text-xs" />
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default BookingTab;
