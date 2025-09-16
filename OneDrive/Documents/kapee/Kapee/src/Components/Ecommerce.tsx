import React, { useState } from "react";
import { Menu, ChevronDown, ChevronRight, X } from "lucide-react";
import { Link } from "react-router-dom";
import ProductCard from "./Product";

interface CategoryItem {
  name: string;
  hasSubmenu: boolean;
}

const EcommerceHero: React.FC = () => {
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const categories: CategoryItem[] = [
    { name: "Men's Clothing", hasSubmenu: true },
    { name: "Women's Clothing", hasSubmenu: true },
    { name: "Accessories", hasSubmenu: true },
    { name: "Shoes", hasSubmenu: true },
    { name: "Jewellery", hasSubmenu: true },
    { name: "Bags & Backpacks", hasSubmenu: true },
    { name: "Watches", hasSubmenu: true },
    { name: "Dresses", hasSubmenu: false },
    { name: "Shirts", hasSubmenu: false },
  ];

  const toggleCategory = (categoryName: string) => {
    setExpandedCategories((prev) => {
      const newExpanded = new Set(prev);
      newExpanded.has(categoryName)
        ? newExpanded.delete(categoryName)
        : newExpanded.add(categoryName);
      return newExpanded;
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Categories Button Section */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="px-4 py-3 mx-auto max-w-7xl">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-gray-900 dark:text-gray-900 transition-all duration-200 bg-yellow-400 dark:bg-yellow-500 rounded hover:bg-yellow-500 dark:hover:bg-yellow-600 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-yellow-600 dark:focus:ring-yellow-500"
          >
            <Menu className="w-5 h-5" />
            <span>SHOP BY CATEGORIES</span>
          </button>
        </div>
      </div>

      {/* Mobile backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-10 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      
      <div className="flex flex-col mx-auto md:flex-row max-w-7xl">
        {/* Sidebar */}
        <div
          className={`fixed top-0 left-0 h-full bg-white dark:bg-gray-800 shadow-lg z-20 transform transition-transform duration-300 ease-in-out md:relative md:w-64 md:translate-x-0 ${
            isSidebarOpen ? "translate-x-0 w-80 sm:w-72" : "-translate-x-full w-0"
          }`}
        >
          <div className="p-6">
            <div className="space-y-1">
              {categories.map((category, index) => (
                <div key={index} className="border-b border-gray-100 last:border-b-0">
                  <button
                    onClick={() => category.hasSubmenu && toggleCategory(category.name)}
                    className="flex items-center justify-between w-full px-2 py-3 text-sm text-left text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 md:text-base transition-colors"
                  >
                    <span className="font-medium">{category.name}</span>
                    {category.hasSubmenu && (
                      <ChevronRight
                        className={`w-4 h-4 transition-transform ${
                          expandedCategories.has(category.name) ? "rotate-90" : ""
                        }`}
                      />
                    )}
                  </button>

                  {category.hasSubmenu && expandedCategories.has(category.name) && (
                    <div className="pb-2 pl-4">
                      <div className="py-1 text-sm text-gray-500">
                        Subcategories would appear here
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-900">
          <div className="relative flex flex-col items-center justify-between px-4 py-8 text-center sm:px-6 md:flex-row md:px-12 md:py-12 lg:h-96 md:text-left">
            {/* Text Content */}
            <div className="flex-1 max-w-lg mb-8 md:mb-0 animate-slide-in-left">
              <span className="text-sm font-bold tracking-wide text-yellow-500 dark:text-yellow-400 sm:text-base lg:text-lg">
                BEATS EP ON-EAR
              </span>
              <h1 className="mt-2 mb-4 text-xl font-bold leading-tight text-gray-900 dark:text-white hero-text-responsive sm:mt-4 sm:mb-6">
                PERSONALIZED <br /> HEADPHONES
              </h1>
              <p className="mb-6 text-base font-medium text-gray-700 dark:text-gray-300 sm:text-lg lg:text-xl sm:mb-8">
                Min. 40-80% Off
              </p>
              <Link to="/buy">
                <button className="px-6 py-3 text-sm font-bold text-gray-900 transition-all duration-300 bg-yellow-400 rounded-lg sm:px-8 sm:py-4 sm:text-base hover:bg-yellow-500 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2">
                  BUY NOW
                </button>
              </Link>
            </div>

            {/* Image Section */}
            <div className="relative flex items-center justify-center flex-1 animate-slide-in-right">
              <img
                src="https://kapee.presslayouts.com/wp-content/uploads/2020/07/JBL-On-Ear-Headphones.jpg"
                alt="headset"
                className="w-40 sm:w-56 md:w-72 lg:w-96 animate-float"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Product Cards */}
      <div className="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8 sm:py-12">
        <div className="grid gap-4 sm:gap-6 lg:gap-8 sm:grid-cols-2 lg:grid-cols-2">
          {/* Speaker Card */}
          <div className="p-4 text-center bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-md card-hover animate-fade-in-up sm:p-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">Premium Speakers</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">High-quality sound systems</p>
          </div>
          {/* Watch Card */}
          <div className="p-4 text-center bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-md card-hover animate-fade-in-up sm:p-6" style={{animationDelay: '0.2s'}}>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">Smart Watches</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Latest technology on your wrist</p>
          </div>
        </div>
      </div>

      <ProductCard />
    </div>
  );
};

export default EcommerceHero;
