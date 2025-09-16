import React, { useState } from "react";
import { Search, User, ShoppingCart, Menu, ChevronDown, X, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from '../context/AuthContext';
import DarkModeToggle from './DarkModeToggle';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  
  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  const navigationItems = [
    {
      name: "HOME",
      to: "/home",
      dropdown: [
        { name: "Home Style 1", to: "/home" },
        { name: "Home Style 2", to: "/home" },
        { name: "Home Style 3", to: "/home" }
      ]
    },
    {
      name: "SHOP",
      to: "/shop",
      dropdown: [
        { name: "All Products", to: "/shop" },
        { name: "Electronics", to: "/shop/electronics" },
        { name: "Clothing", to: "/shop/clothing" },
        { name: "Accessories", to: "/shop/accessories" }
      ]
    },
    {
      name: "PAGES",
      to: "/pages",
      dropdown: [
        { name: "About Us", to: "/pages/about" },
        { name: "Services", to: "/pages/services" },
        { name: "FAQ", to: "/pages/faq" },
        { name: "Terms", to: "/pages/terms" }
      ]
    },
    {
      name: "BLOG",
      to: "/blog",
      dropdown: [
        { name: "Blog Grid", to: "/blog" },
        { name: "Blog List", to: "/blog/list" },
        { name: "Blog Single", to: "/blog/single" }
      ]
    },
    {
      name: "ELEMENTS",
      to: "/elements",
      dropdown: [
        { name: "Buttons", to: "/elements/buttons" },
        { name: "Cards", to: "/elements/cards" },
        { name: "Forms", to: "/elements/forms" }
      ]
    }
  ];

  return (
    <nav className="relative bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-200">
      <div className="flex items-center justify-between px-4 py-3 md:px-6">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold md:text-4xl text-gray-900 dark:text-white hover:text-yellow-500 dark:hover:text-yellow-400 transition-colors">
          kapee.
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-8">
          {navigationItems.map((item, index) => (
            <div key={index} className="relative group">
              <Link
                to={item.to}
                className="flex items-center space-x-1 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-yellow-500 dark:hover:text-yellow-400 transition-colors duration-200"
              >
                <span>{item.name}</span>
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </Link>
              
              {/* Dropdown Menu */}
              <div className="absolute top-full left-0 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
                <div className="py-2">
                  {item.dropdown.map((dropdownItem, dropIndex) => (
                    <Link
                      key={dropIndex}
                      to={dropdownItem.to}
                      className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-yellow-50 dark:hover:bg-gray-700 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors duration-150"
                    >
                      {dropdownItem.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Search bar (hidden on mobile, visible from md) */}
        <div className="hidden md:flex w-1/3 lg:w-1/2 max-w-lg">
          <input
            type="text"
            placeholder="Search for products, categories, brands..."
            className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 rounded-l focus:outline-none focus:ring-2 focus:ring-yellow-400 dark:focus:ring-yellow-500 focus:border-transparent"
          />
          <button className="px-4 bg-yellow-400 hover:bg-yellow-500 dark:bg-yellow-500 dark:hover:bg-yellow-600 rounded-r transition-colors text-gray-900">
            <Search className="w-5 h-5" />
          </button>
        </div>

        {/* Right side icons */}
        <div className="flex items-center space-x-2 md:space-x-4">
          {/* Search Icon (mobile only) */}
          <button 
            className="p-2 md:hidden text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            <Search className="w-6 h-6" />
          </button>

          {/* Dark Mode Toggle */}
          <DarkModeToggle size="sm" className="mr-2" />

          {/* User Account Dropdown */}
          <div className="hidden md:flex relative group">
            <div className="flex items-center space-x-1 cursor-pointer text-gray-700 dark:text-gray-200 hover:text-yellow-500 dark:hover:text-yellow-400 transition-colors px-2 py-1">
              <User className="w-5 h-5" />
              <span className="text-sm">
                {isAuthenticated ? (
                  <>
                    HELLO,
                    <br />
                    <span className="font-semibold">{user?.firstName?.toUpperCase()}</span>
                  </>
                ) : (
                  <>
                    HELLO,
                    <br />
                    <span className="font-semibold">SIGN IN</span>
                  </>
                )}
              </span>
            </div>
            
            {/* User Dropdown */}
            <div className="absolute top-full right-0 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
              <div className="py-2">
                {isAuthenticated ? (
                  <>
                    <Link to="/dashboard" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-yellow-50 dark:hover:bg-gray-700 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">
                      Dashboard
                    </Link>
                    <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-yellow-50 dark:hover:bg-gray-700 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">
                      My Account
                    </Link>
                    <Link to="/orders" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-yellow-50 dark:hover:bg-gray-700 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">
                      My Orders
                    </Link>
                    <hr className="border-gray-200 dark:border-gray-600 my-1" />
                    <button 
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-800 dark:hover:text-red-300 transition-colors flex items-center"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-yellow-50 dark:hover:bg-gray-700 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">
                      Sign In
                    </Link>
                    <Link to="/register" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-yellow-50 dark:hover:bg-gray-700 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">
                      Create Account
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Shopping Cart */}
          <Link to="/cart" className="flex items-center space-x-1 text-gray-700 dark:text-gray-200 hover:text-yellow-500 dark:hover:text-yellow-400 transition-colors p-2">
            <ShoppingCart className="w-6 h-6" />
            <span className="hidden text-sm md:inline">$0.00</span>
          </Link>

          {/* Mobile Menu Toggle */}
          <button 
            className="p-2 lg:hidden text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      {isSearchOpen && (
        <div className="md:hidden px-4 pb-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
          <div className="flex">
            <input
              type="text"
              placeholder="Search for products..."
              className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-l focus:outline-none focus:ring-2 focus:ring-yellow-400 dark:focus:ring-yellow-500"
            />
            <button className="px-4 bg-yellow-400 hover:bg-yellow-500 dark:bg-yellow-500 dark:hover:bg-yellow-600 rounded-r transition-colors text-gray-900">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 shadow-lg">
          <div className="px-4 py-4 space-y-4">
            {navigationItems.map((item, index) => (
              <div key={index}>
                <Link
                  to={item.to}
                  className="block py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-yellow-500 dark:hover:text-yellow-400 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
                <div className="ml-4 space-y-1">
                  {item.dropdown.map((dropdownItem, dropIndex) => (
                    <Link
                      key={dropIndex}
                      to={dropdownItem.to}
                      className="block py-1 text-sm text-gray-500 dark:text-gray-400 hover:text-yellow-500 dark:hover:text-yellow-400 transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {dropdownItem.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            
            <hr className="border-gray-200 dark:border-gray-700" />
            
            {/* Dark Mode Toggle Mobile */}
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Dark Mode</span>
              <DarkModeToggle size="sm" />
            </div>
            
            <hr className="border-gray-200 dark:border-gray-700" />
            
            {/* Mobile User Menu */}
            <div className="space-y-2">
              {isAuthenticated ? (
                <>
                  <div className="px-2 py-1 text-sm font-medium text-gray-800 dark:text-gray-200">
                    Welcome, {user?.firstName}!
                  </div>
                  <Link to="/dashboard" className="block py-2 text-sm text-gray-700 dark:text-gray-200 hover:text-yellow-500 dark:hover:text-yellow-400 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Dashboard</Link>
                  <Link to="/profile" className="block py-2 text-sm text-gray-700 dark:text-gray-200 hover:text-yellow-500 dark:hover:text-yellow-400 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>My Account</Link>
                  <Link to="/orders" className="block py-2 text-sm text-gray-700 dark:text-gray-200 hover:text-yellow-500 dark:hover:text-yellow-400 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>My Orders</Link>
                  <button 
                    onClick={() => {
                      handleLogout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full text-left py-2 text-sm text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 transition-colors flex items-center"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="block py-2 text-sm text-gray-700 dark:text-gray-200 hover:text-yellow-500 dark:hover:text-yellow-400 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Sign In</Link>
                  <Link to="/register" className="block py-2 text-sm text-gray-700 dark:text-gray-200 hover:text-yellow-500 dark:hover:text-yellow-400 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Create Account</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
