import React from "react";
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white mt-auto">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
        {/* Column 1 - JAL Group */}
        <div>
          <h4 className="font-semibold mb-3 text-sm tracking-wide">
            JAL GROUP
          </h4>
          <ul className="space-y-2 text-xs text-gray-400">
            <li>
              <a href="#" className="hover:underline">
                Top page
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Vision
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Our Businesses
              </a>
            </li>
          </ul>
        </div>

        {/* Column 2 - Travel Tips */}
        <div>
          <h4 className="font-semibold mb-3 text-sm tracking-wide">
            TRAVEL TIPS AND EXTRA
          </h4>
          <ul className="space-y-2 text-xs text-gray-400">
            <li>
              <a href="#" className="hover:underline">
                Safety
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Sustainability
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Investor Relations
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Press Releases
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3 - Social Media */}
        <div>
          <h4 className="font-semibold mb-3 text-sm tracking-wide">
            JAL SOCIAL MEDIA
          </h4>
          <div className="flex gap-4 text-lg mb-5">
            <a href="#" className="hover:text-red-500">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-red-500">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-red-500">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-red-500">
              <FaYoutube />
            </a>
          </div>

          <a href="#" className="block mb-3">
            <img
              src="https://www.jal.co.jp/jp/en/commonY20/img_sites/icon_jalapp.png"
              alt="JAL APP"
              className="w-10 h-10"
            />
          </a>

          <h4 className="font-semibold mb-2 text-sm tracking-wide">
            JAL MOBILE APP
          </h4>
          <div className="flex gap-2">
            <img
              src="https://www.jal.co.jp/jp/en/commonY20/img_sites/btn_app_store_2023.png"
              alt="App Store"
              className="h-8"
            />
            <img
              src="https://www.jal.co.jp/jp/en/commonY20/img_sites/btn_google_play_2023.png"
              alt="Google Play"
              className="h-8"
            />
          </div>
        </div>
      </div>

      {/* Bottom Links */}
      <div className="border-t border-yellow-600">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center text-[11px] text-gray-400 gap-3">
          <div className="flex gap-4 flex-wrap justify-center">
            <a href="#" className="hover:underline">
              System Maintenance
            </a>
            <a href="#" className="hover:underline">
              Website Policy
            </a>
            <a href="#" className="hover:underline">
              About Trademarks
            </a>
            <a href="#" className="hover:underline">
              Web Accessibility
            </a>
            <a href="#" className="hover:underline">
              Privacy Policy
            </a>
            <a href="#" className="hover:underline">
              Conditions of Carriage
            </a>
          </div>
          <p className="text-center">
            Copyright © Japan Airlines. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
