import React, { useState } from "react";
import { FolderOpen, Copy, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

export const Topbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative flex items-center justify-between px-4 py-2 text-xs text-black dark:text-gray-900 bg-yellow-400 dark:bg-yellow-500 md:text-sm md:px-6">
      {/* Left side: Language + Currency */}
      <div className="flex space-x-2 md:space-x-4">
        <select className="text-black dark:text-gray-900 bg-yellow-400 dark:bg-yellow-500 border-none focus:outline-none hover:bg-yellow-300 dark:hover:bg-yellow-400 transition-colors rounded px-1">
          <option>ENGLISH</option>
          <option>Française</option>
          <option>Deutsch</option>
        </select>
        <select className="text-black dark:text-gray-900 bg-yellow-400 dark:bg-yellow-500 border-none focus:outline-none hover:bg-yellow-300 dark:hover:bg-yellow-400 transition-colors rounded px-1">
          <option>$ DOLLAR</option>
          <option>₹ RUPEE (INR)</option>
          <option>£ Pound</option>
          <option>€ Euro</option>
        </select>
      </div>

      {/* Desktop menu */}
      <div className="hidden space-x-4 md:flex">
        <span className="hidden lg:inline">WELCOME TO OUR STORE!</span>
        <a href="#" className="hover:underline flex items-center space-x-1">
          <FolderOpen size={14} />
          <span>BLOG</span>
        </a>
        <a href="#" className="hover:underline flex items-center space-x-1">
          <Copy size={14} />
          <span>FAQ</span>
        </a>
        <Link to="/Contact" className="hover:underline">
          CONTACT US
        </Link>
      </div>

      {/* Mobile menu button */}
      <button
        className="md:hidden p-2 hover:bg-yellow-300 dark:hover:bg-yellow-400 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-600 dark:focus:ring-yellow-400"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="absolute top-10 right-0 z-50 w-64 bg-white border border-gray-200 rounded-lg shadow-xl md:hidden transform transition-all duration-300">
          <div className="py-2">
            <div className="px-4 py-3 bg-yellow-50 border-b border-gray-200">
              <span className="text-sm font-medium text-gray-800">
                WELCOME TO OUR STORE!
              </span>
            </div>
            
            {/* Language & Currency */}
            <div className="px-4 py-3 border-b border-gray-200">
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">LANGUAGE</label>
                  <select className="w-full text-sm bg-gray-50 border border-gray-200 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-yellow-400">
                    <option>ENGLISH</option>
                    <option>Française</option>
                    <option>Deutsch</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">CURRENCY</label>
                  <select className="w-full text-sm bg-gray-50 border border-gray-200 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-yellow-400">
                    <option>$ DOLLAR</option>
                    <option>₹ RUPEE (INR)</option>
                    <option>£ Pound</option>
                    <option>€ Euro</option>
                  </select>
                </div>
              </div>
            </div>
            
            {/* Navigation Links */}
            <div className="py-2">
              <a href="#" className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-yellow-50 hover:text-yellow-600 transition-colors">
                <FolderOpen size={16} className="mr-3" />
                <span>BLOG</span>
              </a>
              <a href="#" className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-yellow-50 hover:text-yellow-600 transition-colors">
                <Copy size={16} className="mr-3" />
                <span>FAQ</span>
              </a>
              <Link
                to="/Contact"
                className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-yellow-50 hover:text-yellow-600 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                <span>CONTACT US</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Topbar;
