import React, { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { dummyOrders } from "../assets/assets";

const MyOrders = () => {
  const [myOrders, setMyOrders] = useState([]);
  const { currency } = useAppContext();

  useEffect(() => {
    // Process orders and ensure all data is valid
    const processedOrders = dummyOrders.map(order => ({
      ...order,
      // Ensure items array exists and has valid products
      items: (order.items || []).filter(item => item?.product),
      // Set default values if missing
      paymentType: order.paymentType || "Unknown",
      status: order.status || "Processing",
      createdAt: order.createdAt || new Date().toISOString()
    })).filter(order => order.items.length > 0); // Only keep orders with valid items
    
    setMyOrders(processedOrders);
  }, []);

  const formatCurrency = (amount) => {
    return `${currency}${amount?.toFixed(2) || "0.00"}`;
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return "text-green-600";
      case "cancelled":
        return "text-red-600";
      case "shipped":
        return "text-blue-600";
      default:
        return "text-yellow-600";
    }
  };

  return (
    <div className="mt-16 pb-16 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col items-start mb-8">
        <h1 className="text-2xl font-semibold uppercase">My Orders</h1>
        <div className="w-16 h-1 bg-primary rounded-full mt-1"></div>
      </div>

      {myOrders.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-500 text-lg mb-4">You haven't placed any orders yet.</p>
          <button 
            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-dark transition"
            onClick={() => window.location.href = "/"}
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {myOrders.map((order) => (
            <div
              key={order._id}
              className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm"
            >
              <div className="bg-gray-50 px-5 py-4 border-b border-gray-200">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div className="flex items-center gap-4">
                    <span className="font-medium">Order #{order._id}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)} bg-opacity-10 ${getStatusColor(order.status).replace("text", "bg")}`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <span>Placed on: {new Date(order.createdAt).toLocaleDateString()}</span>
                    <span>Payment: {order.paymentType}</span>
                    <span className="font-semibold">Total: {formatCurrency(order.amount)}</span>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-gray-200">
                {order.items.map((item) => (
                  <div
                    key={`${order._id}-${item.product._id}`}
                    className="p-5"
                  >
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="bg-gray-100 p-2 rounded-lg flex-shrink-0">
                          <img
                            src={item.product.image?.[0] || "/placeholder-product.png"}
                            alt={item.product.name}
                            className="w-20 h-20 object-contain"
                            onError={(e) => {
                              e.target.src = "/placeholder-product.png";
                            }}
                          />
                        </div>
                        <div>
                          <h3 className="text-lg font-medium text-gray-800 mb-1">
                            {item.product.name}
                          </h3>
                          <p className="text-gray-500 text-sm mb-2">
                            {item.product.category}
                          </p>
                          <p className="text-gray-700">
                            {item.quantity} × {formatCurrency(item.product.offerPrice || item.product.price)}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col items-end justify-between">
                        <p className="text-lg font-semibold">
                          {formatCurrency((item.product.offerPrice || item.product.price) * item.quantity)}
                        </p>
                        <p className={`text-sm ${getStatusColor(item.status || order.status)}`}>
                          {item.status || order.status}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;