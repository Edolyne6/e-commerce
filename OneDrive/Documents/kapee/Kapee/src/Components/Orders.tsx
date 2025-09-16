import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ArrowLeft, Eye, Download, Truck, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const Orders: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const orders = [
    {
      id: 'ORD-2025-001',
      date: '2025-01-15',
      status: 'delivered',
      total: '$89.99',
      items: [
        { name: 'Wireless Bluetooth Headphones', quantity: 1, price: '$79.99', image: '/api/placeholder/60/60' },
        { name: 'Phone Case', quantity: 1, price: '$9.99', image: '/api/placeholder/60/60' }
      ],
      tracking: 'TRK123456789',
      deliveryDate: '2025-01-15'
    },
    {
      id: 'ORD-2025-002',
      date: '2025-01-12',
      status: 'shipped',
      total: '$156.50',
      items: [
        { name: 'Smart Watch Series 5', quantity: 1, price: '$129.99', image: '/api/placeholder/60/60' },
        { name: 'Watch Band', quantity: 1, price: '$19.99', image: '/api/placeholder/60/60' },
        { name: 'Screen Protector', quantity: 1, price: '$6.52', image: '/api/placeholder/60/60' }
      ],
      tracking: 'TRK987654321',
      estimatedDelivery: '2025-01-18'
    },
    {
      id: 'ORD-2025-003',
      date: '2025-01-08',
      status: 'processing',
      total: '$45.00',
      items: [
        { name: 'USB-C Cable', quantity: 2, price: '$22.50 each', image: '/api/placeholder/60/60' }
      ],
      estimatedShipping: '2025-01-17'
    },
    {
      id: 'ORD-2025-004',
      date: '2025-01-05',
      status: 'cancelled',
      total: '$299.99',
      items: [
        { name: 'Wireless Speaker', quantity: 1, price: '$299.99', image: '/api/placeholder/60/60' }
      ],
      cancelReason: 'Requested by customer'
    }
  ];

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'delivered':
        return {
          color: 'bg-green-100 text-green-800',
          icon: CheckCircle,
          label: 'Delivered'
        };
      case 'shipped':
        return {
          color: 'bg-blue-100 text-blue-800',
          icon: Truck,
          label: 'Shipped'
        };
      case 'processing':
        return {
          color: 'bg-yellow-100 text-yellow-800',
          icon: Clock,
          label: 'Processing'
        };
      case 'cancelled':
        return {
          color: 'bg-red-100 text-red-800',
          icon: AlertCircle,
          label: 'Cancelled'
        };
      default:
        return {
          color: 'bg-gray-100 text-gray-800',
          icon: Package,
          label: 'Unknown'
        };
    }
  };

  const filteredOrders = selectedFilter === 'all' 
    ? orders 
    : orders.filter(order => order.status === selectedFilter);

  const filterOptions = [
    { value: 'all', label: 'All Orders', count: orders.length },
    { value: 'delivered', label: 'Delivered', count: orders.filter(o => o.status === 'delivered').length },
    { value: 'shipped', label: 'Shipped', count: orders.filter(o => o.status === 'shipped').length },
    { value: 'processing', label: 'Processing', count: orders.filter(o => o.status === 'processing').length },
    { value: 'cancelled', label: 'Cancelled', count: orders.filter(o => o.status === 'cancelled').length }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-6">
            <Link
              to="/dashboard"
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors mr-4"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Dashboard
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Order History</h1>
              <p className="text-sm text-gray-600">
                Track your orders and view purchase history
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Tabs */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-wrap gap-2">
            {filterOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setSelectedFilter(option.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedFilter === option.value
                    ? 'bg-yellow-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {option.label} ({option.count})
              </button>
            ))}
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {filteredOrders.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No orders found</h3>
              <p className="text-gray-500 mb-4">
                {selectedFilter === 'all' 
                  ? "You haven't placed any orders yet."
                  : `No ${selectedFilter} orders found.`
                }
              </p>
              <Link
                to="/shop"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-yellow-500 hover:bg-yellow-600 transition-colors"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            filteredOrders.map((order) => {
              const statusConfig = getStatusConfig(order.status);
              const StatusIcon = statusConfig.icon;

              return (
                <div key={order.id} className="bg-white rounded-lg shadow-md p-6">
                  {/* Order Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                    <div className="mb-4 sm:mb-0">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{order.id}</h3>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig.color}`}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {statusConfig.label}
                        </span>
                      </div>
                      <div className="text-sm text-gray-500 space-y-1">
                        <p>Order placed: {new Date(order.date).toLocaleDateString()}</p>
                        {order.status === 'delivered' && order.deliveryDate && (
                          <p>Delivered: {new Date(order.deliveryDate).toLocaleDateString()}</p>
                        )}
                        {order.status === 'shipped' && order.estimatedDelivery && (
                          <p>Estimated delivery: {new Date(order.estimatedDelivery).toLocaleDateString()}</p>
                        )}
                        {order.status === 'processing' && order.estimatedShipping && (
                          <p>Estimated shipping: {new Date(order.estimatedShipping).toLocaleDateString()}</p>
                        )}
                        {order.status === 'cancelled' && order.cancelReason && (
                          <p className="text-red-600">Reason: {order.cancelReason}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col sm:items-end">
                      <p className="text-lg font-semibold text-gray-900 mb-2">{order.total}</p>
                      <div className="flex space-x-2">
                        <button className="inline-flex items-center px-3 py-1 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors">
                          <Eye className="w-4 h-4 mr-1" />
                          View Details
                        </button>
                        {order.status === 'delivered' && (
                          <button className="inline-flex items-center px-3 py-1 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors">
                            <Download className="w-4 h-4 mr-1" />
                            Invoice
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Tracking Info */}
                  {order.tracking && (
                    <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Truck className="w-5 h-5 text-blue-600 mr-2" />
                          <span className="text-sm font-medium text-blue-800">
                            Tracking: {order.tracking}
                          </span>
                        </div>
                        <button className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors">
                          Track Package
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Order Items */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-medium text-gray-900">Items ({order.items.length})</h4>
                    {order.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                            <Package className="w-6 h-6 text-gray-400" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                          <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                        </div>
                        <div className="flex-shrink-0">
                          <p className="text-sm font-medium text-gray-900">{item.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Actions */}
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex flex-wrap gap-2">
                      {order.status === 'delivered' && (
                        <>
                          <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-yellow-500 hover:bg-yellow-600 transition-colors">
                            Buy Again
                          </button>
                          <button className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors">
                            Write Review
                          </button>
                          <button className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors">
                            Return/Exchange
                          </button>
                        </>
                      )}
                      {order.status === 'processing' && (
                        <button className="inline-flex items-center px-4 py-2 border border-red-300 text-sm font-medium rounded-lg text-red-700 bg-white hover:bg-red-50 transition-colors">
                          Cancel Order
                        </button>
                      )}
                      {order.status === 'shipped' && (
                        <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-500 hover:bg-blue-600 transition-colors">
                          <Truck className="w-4 h-4 mr-2" />
                          Track Order
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default Orders;
