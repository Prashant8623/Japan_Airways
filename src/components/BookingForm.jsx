import React, { useState } from "react";
import {
  FaPlaneDeparture,
  FaExchangeAlt,
  FaSearch,
  FaArrowLeft,
} from "react-icons/fa";

const BookingForm = ({ onClose }) => {
  const [tripType, setTripType] = useState("round");

  return (
    <div className="bg-white rounded-none p-4 mt-10 max-w-5xl mx-auto relative shadow-lg">
      {/* Cancel Arrow */}
      <button
        onClick={onClose}
        className="absolute -top-10 left-0 flex items-center text-white bg-red-600 px-3 py-1 rounded-tr-lg rounded-br-lg hover:bg-red-700 transition"
      >
        <FaArrowLeft className="mr-2" /> Cancel
      </button>

      {/* Trip Type */}
      <div className="flex space-x-6 mb-6 mt-4">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="radio"
            name="tripType"
            value="round"
            checked={tripType === "round"}
            onChange={() => setTripType("round")}
            className="accent-red-600"
          />
          <span className="text-red-600 font-medium">Round-trip</span>
        </label>
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="radio"
            name="tripType"
            value="oneway"
            checked={tripType === "oneway"}
            onChange={() => setTripType("oneway")}
            className="accent-red-600"
          />
          <span className="text-gray-700">One-way</span>
        </label>
      </div>

      {/* Form Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* From */}
        <div className="relative">
          <label className="block text-sm text-gray-500 mb-1">From</label>
          <div className="flex items-center border rounded px-3 py-2">
            <FaPlaneDeparture className="text-red-600 mr-2" />
            <input
              type="text"
              placeholder="Select an airport/city in Japan"
              className="flex-1 outline-none"
            />
          </div>
        </div>

        {/* To */}
        <div className="relative">
          <label className="block text-sm text-gray-500 mb-1">To</label>
          <div className="flex items-center border rounded px-3 py-2">
            <FaPlaneDeparture className="text-red-600 mr-2" />
            <input
              type="text"
              placeholder="Select an airport/city in Japan"
              className="flex-1 outline-none"
            />
          </div>
          {/* Swap button */}
          <button
            type="button"
            className="absolute -left-6 top-9 bg-white border rounded-full p-1 shadow hover:bg-gray-100"
          >
            <FaExchangeAlt className="text-red-600" />
          </button>
        </div>

        {/* Date */}
        <div>
          <label className="block text-sm text-gray-500 mb-1">Date</label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="date"
              className="border rounded px-3 py-2 outline-none"
            />
            {tripType === "round" && (
              <input
                type="date"
                className="border rounded px-3 py-2 outline-none"
              />
            )}
          </div>
        </div>

        {/* Passenger */}
        <div>
          <label className="block text-sm text-gray-500 mb-1">Passenger</label>
          <input
            type="text"
            placeholder="1 Adult, 0 Child, 0 Infant"
            className="border rounded px-3 py-2 w-full outline-none"
          />
        </div>

        {/* Class */}
        <div>
          <label className="block text-sm text-gray-500 mb-1">Class</label>
          <select className="border rounded px-3 py-2 w-full outline-none">
            <option>Economy Class + Class J</option>
            <option>Business Class</option>
            <option>First Class</option>
          </select>
        </div>

        {/* Discount */}
        <div>
          <label className="block text-sm text-gray-500 mb-1">
            Discounts for limited passenger
          </label>
          <select className="border rounded px-3 py-2 w-full outline-none">
            <option>JAL CARD</option>
            <option>Student</option>
            <option>Senior</option>
          </select>
        </div>
      </div>

      {/* Search Button */}
      <div className="mt-6">
        <button className="flex items-center justify-center w-full bg-red-600 text-white py-3 rounded hover:bg-red-700 transition">
          <FaSearch className="mr-2" /> Search flights
        </button>
      </div>
    </div>
  );
};

export default BookingForm;
