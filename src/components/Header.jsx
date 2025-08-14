import React, { useState } from "react";
import { Menu, X, Globe } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-black text-white sticky top-0 z-[9999] shadow-lg">
      {/* Top bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14">
          {/* Left: Logo + Globe */}
          <div className="flex items-center gap-3">
            <a href="#" className="flex items-center gap-2">
              <img
                src="https://www.jal.co.jp/jp/en/commonY20/img_sites/logo_jal.svg"
                alt="Japan Airlines"
                className="h-7 w-auto"
              />
            </a>
            <Globe size={20} className="text-white" />
          </div>

          {/* Middle Nav (Desktop) */}
          <nav className="hidden md:flex gap-6">
            <a href="#" className="hover:underline">
              Domestic
            </a>
            <a href="#" className="hover:underline">
              International
            </a>
            <a href="#" className="hover:underline">
              Mileage
            </a>
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-4">
            <span className="text-sm">Japan - English</span>
            <button className="bg-red-600 px-4 py-1 rounded-full hover:bg-red-700 text-sm font-semibold">
              LOGIN
            </button>
            <input
              type="text"
              placeholder="Insite Search"
              className="px-3 py-1 rounded text-black text-sm"
            />
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Second Row (Desktop) */}
      <div className="hidden md:flex bg-black border-t border-gray-700 text-sm">
        <div className="max-w-7xl mx-auto px-4 flex gap-6 py-2">
          <a href="#" className="hover:underline">
            Special Assistance
          </a>
          <a href="#" className="hover:underline">
            Help & Contacts
          </a>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black border-t border-gray-700">
          <nav className="flex flex-col p-4 gap-4">
            <a href="#">Domestic</a>
            <a href="#">International</a>
            <a href="#">Mileage</a>
            <span>Japan - English</span>
            <button className="bg-red-600 px-4 py-2 rounded-full hover:bg-red-700">
              LOGIN
            </button>
            <input
              type="text"
              placeholder="Insite Search"
              className="px-3 py-1 rounded text-black text-sm"
            />
            <a href="#">Special Assistance</a>
            <a href="#">Help & Contacts</a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
