
import React from "react";
import image from "../assets/visa.png";
const Footer2: React.FC = () => {
  return (
    <footer className="flex flex-col items-center justify-between px-6 py-4 bg-gray-900 border-t border-gray-700 md:flex-row">
      {/* Left side - copyright */}
      <p className="text-sm text-gray-300">
        © 2025 by <span className="font-medium text-yellow-400">Kapee</span>. All Rights Reserved.
      </p>

      {/* Right side - payment icons */}
      <div className="flex mt-3 space-x-3 md:mt-0">
        <img src={image} alt="Visa" className="h-6 opacity-80 hover:opacity-100 transition-opacity" />
        <span className="text-xs text-gray-400">Secure Payment</span>
      </div>
    </footer>
  );
};

export default Footer2;
