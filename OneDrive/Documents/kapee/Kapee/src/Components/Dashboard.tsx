import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { User, ShoppingBag, Settings, LogOut, Package, Heart, MapPin, CreditCard, Bell, Home, Menu, X, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import DarkModeToggle from './DarkModeToggle';

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const sidebarItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: Home,
      description: 'Overview & Stats'
    },
    {
      name: 'Orders',
      path: '/orders', 
      icon: Package,
      description: 'Order History'
    },
    {
      name: 'Wishlist',
      path: '/wishlist',
      icon: Heart,
      description: 'Saved Items'
    },
    {
      name: 'Profile',
      path: '/profile',
      icon: User,
      description: 'Account Info'
    },
    {
      name: 'Addresses',
      path: '/addresses',
      icon: MapPin,
      description: 'Shipping Addresses'
    },
    {
      name: 'Payment Methods',
      path: '/payment-methods',
      icon: CreditCard,
      description: 'Saved Cards'
    },
    {
      name: 'Settings',
      path: '/settings',
      icon: Settings,
      description: 'Preferences'
    },
    {
      name: 'Notifications',
      path: '/notifications',
      icon: Bell,
      description: 'Alerts & Updates'
    }
  ];

  const handleLogout = () => {
    logout();
    // Redirect to homepage after logout
    navigate('/', { replace: true });
  };

  const dashboardStats = [
    {
      title: 'Total Orders',
      value: '12',
      icon: ShoppingBag,
      color: 'bg-blue-500',
      link: '/orders'
    },
    {
      title: 'Wishlist Items',
      value: '8',
      icon: Heart,
      color: 'bg-red-500',
      link: '/wishlist'
    },
    {
      title: 'Addresses',
      value: '2',
      icon: MapPin,
      color: 'bg-green-500',
      link: '/profile'
    },
    {
      title: 'Payment Methods',
      value: '3',
      icon: CreditCard,
      color: 'bg-purple-500',
      link: '/profile'
    }
  ];

  const quickActions = [
    {
      title: 'View Orders',
      description: 'Track your recent purchases',
      icon: Package,
      link: '/orders',
      color: 'bg-yellow-500'
    },
    {
      title: 'Edit Profile',
      description: 'Update your personal information',
      icon: User,
      link: '/profile',
      color: 'bg-blue-500'
    },
    {
      title: 'Account Settings',
      description: 'Manage your account preferences',
      icon: Settings,
      link: '/profile',
      color: 'bg-gray-500'
    },
    {
      title: 'Notifications',
      description: 'Manage your notification preferences',
      icon: Bell,
      link: '/profile',
      color: 'bg-indigo-500'
    }
  ];

  const recentOrders = [
    {
      id: 'ORD-2025-001',
      date: '2025-01-15',
      status: 'Delivered',
      total: '$89.99',
      items: 2
    },
    {
      id: 'ORD-2025-002', 
      date: '2025-01-12',
      status: 'Shipped',
      total: '$156.50',
      items: 3
    },
    {
      id: 'ORD-2025-003',
      date: '2025-01-08',
      status: 'Processing',
      total: '$45.00',
      items: 1
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Mobile sidebar overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-30 w-64 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div className="text-sm">
              <p className="font-semibold text-gray-900 dark:text-white">{user?.firstName}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Account Dashboard</p>
            </div>
          </div>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden p-1 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <nav className="mt-6 px-3">
          <div className="space-y-1">
            {sidebarItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={index}
                  to={item.path}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-colors group ${
                    isActive
                      ? 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className={`w-5 h-5 mr-3 flex-shrink-0 ${
                    isActive ? 'text-yellow-600 dark:text-yellow-400' : 'text-gray-400 group-hover:text-gray-500'
                  }`} />
                  <div className="flex-1">
                    <div className="text-sm font-medium">{item.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{item.description}</div>
                  </div>
                  {isActive && (
                    <ChevronRight className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
                  )}
                </Link>
              );
            })}
          </div>
          
          {/* Logout button in sidebar */}
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-3 py-3 text-sm font-medium text-red-600 dark:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-700 dark:hover:text-red-300 transition-colors group"
            >
              <LogOut className="w-5 h-5 mr-3 flex-shrink-0" />
              <div className="flex-1 text-left">
                <div className="text-sm font-medium">Sign Out</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Return to homepage</div>
              </div>
            </button>
          </div>
        </nav>
      </div>
      
      {/* Main content */}
      <div className="flex-1 lg:ml-0">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setIsSidebarOpen(true)}
                  className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <Menu className="w-6 h-6" />
                </button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Welcome back, {user?.firstName}!
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Manage your account and track your orders
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <DarkModeToggle size="sm" />
                <button
                  onClick={handleLogout}
                  className="hidden lg:flex items-center space-x-2 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Dashboard Content */}
        <div className="px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {dashboardStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Link
                key={index}
                to={stat.link}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow card-hover"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{stat.value}</p>
                  </div>
                  <div className={`${stat.color} p-3 rounded-full text-white`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Quick Actions */}
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Quick Actions</h2>
            <div className="space-y-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={index}
                    to={action.link}
                    className="flex items-center p-4 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-yellow-300 dark:hover:border-yellow-400 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 transition-all duration-200 group"
                  >
                    <div className={`${action.color} p-2 rounded-lg text-white group-hover:scale-110 transition-transform`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="ml-4 flex-1">
                      <h3 className="text-sm font-medium text-gray-900 dark:text-white">{action.title}</h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{action.description}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Recent Orders */}
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Orders</h2>
              <Link 
                to="/orders" 
                className="text-sm text-yellow-500 hover:text-yellow-600 font-medium transition-colors"
              >
                View all
              </Link>
            </div>
            <div className="space-y-4">
              {recentOrders.map((order, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{order.id}</span>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                        order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                      <span>{order.date}</span>
                      <span>{order.items} item(s) • {order.total}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

          {/* Account Information */}
          <div className="mt-8 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Account Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                <p className="text-sm text-gray-900 dark:text-white">{user?.firstName} {user?.lastName}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
                <p className="text-sm text-gray-900 dark:text-white">{user?.email}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone Number</label>
                <p className="text-sm text-gray-900 dark:text-white">{user?.phone || 'Not provided'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Member Since</label>
                <p className="text-sm text-gray-900 dark:text-white">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                </p>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <Link
              to="/profile"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-yellow-500 hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 transition-colors"
            >
              <User className="w-4 h-4 mr-2" />
              Edit Profile
            </Link>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
