import React from "react";
import Footer2 from "./Footer2";

const Footer: React.FC = () => {
  return (
    <div className="px-6 py-8 bg-gray-800 dark:bg-gray-900"> {/* Dark gray background */}
      <div className="container grid grid-cols-1 gap-6 mx-auto text-gray-100 dark:text-gray-200 md:grid-cols-4">
        
        {/* Information Section */}
        <div>
          <h3 className="mb-2 text-lg font-bold">INFORMATION</h3>
          <ul className="space-y-1">
            <li><a href="#" className="hover:text-yellow-400 dark:hover:text-yellow-300 transition-colors">Store Location</a></li>
            <li><a href="#" className="hover:text-yellow-400 dark:hover:text-yellow-300 transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-yellow-400 dark:hover:text-yellow-300 transition-colors">Shipping & Delivery</a></li>
            <li><a href="#" className="hover:text-yellow-400 dark:hover:text-yellow-300 transition-colors">Latest News</a></li>
            <li><a href="#" className="hover:text-yellow-400 dark:hover:text-yellow-300 transition-colors">Our Sitemap</a></li>
          </ul>
        </div>

        {/* Our Service Section */}
        <div>
          <h3 className="mb-2 text-lg font-bold">OUR SERVICE</h3>
          <ul className="space-y-1">
            <li><a href="#" className="hover:text-yellow-400">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-yellow-400">Terms of Sale</a></li>
            <li><a href="#" className="hover:text-yellow-400">Customer Service</a></li>
            <li><a href="#" className="hover:text-yellow-400">Payments</a></li>
          </ul>
        </div>

        {/* My Account Section */}
        <div>
          <h3 className="mb-2 text-lg font-bold">MY ACCOUNT</h3>
          <ul className="space-y-1">
            <li><a href="#" className="hover:text-yellow-400">My Account</a></li>
            <li><a href="#" className="hover:text-yellow-400">My Shop</a></li>
            <li><a href="#" className="hover:text-yellow-400">My Cart</a></li>
            <li><a href="#" className="hover:text-yellow-400">My Wishlist</a></li>
            <li><a href="#" className="hover:text-yellow-400">Tracking Order</a></li>
          </ul>
        </div>

        {/* Newsletter Section */}
        <div>
          <h3 className="mb-2 text-lg font-bold">NEWSLETTER</h3>
          <p className="mb-4">Subscribe to our mailing list to get the new updates!</p>
          <input
            type="email"
            placeholder="Your email address"
            className="w-full p-2 mb-2 text-black dark:text-gray-900 bg-white dark:bg-gray-100 border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <button className="px-4 py-2 text-white bg-yellow-500 rounded hover:bg-yellow-600 dark:bg-yellow-600 dark:hover:bg-yellow-700 transition-colors">
            SIGN UP
          </button>
        </div>
      </div>

      {/* Contact Information */}
      <div className="mt-6 text-center text-gray-300 dark:text-gray-400">
        <p className="mb-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <p className="mb-1 font-medium text-yellow-400 dark:text-yellow-300">576-245-2478 | info@kapee.com</p>
        <p className="text-sm">Mon-Fri: 9:00 AM - 6:00 PM</p>
      </div>

      {/* Social Media Links */}
      <div className="flex justify-center mt-6 space-x-6 text-gray-300 dark:text-gray-400">
        <a href="#" className="transition-colors duration-200 hover:text-yellow-400 dark:hover:text-yellow-300 hover:scale-110">
          <span className="text-lg">Facebook</span>
        </a>
        <a href="#" className="transition-colors duration-200 hover:text-yellow-400 dark:hover:text-yellow-300 hover:scale-110">
          <span className="text-lg">Twitter</span>
        </a>
        <a href="#" className="transition-colors duration-200 hover:text-yellow-400 dark:hover:text-yellow-300 hover:scale-110">
          <span className="text-lg">Instagram</span>
        </a>
        <a href="#" className="transition-colors duration-200 hover:text-yellow-400 dark:hover:text-yellow-300 hover:scale-110">
          <span className="text-lg">LinkedIn</span>
        </a>
      </div>
      <Footer2/>
    </div>
  );
};

export default Footer;
