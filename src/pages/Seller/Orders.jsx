import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { assets, dummyOrders } from "../../assets/assets";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Orders = () => {
  const { currency } = useAppContext();
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Enhanced dummy orders with proper payment methods
  const enhancedDummyOrders = dummyOrders.map((order, index) => ({
    ...order,
    id: `order_${index + 1}`,
    orderId: `ORD${1000 + index}`,
    paymentType: index % 2 === 0 ? "razorpay" : "cod", // Alternate between payment methods
    status: index % 2 === 0 ? "paid" : index % 3 === 0 ? "pending" : "shipped",
    isPaid: index % 2 === 0,
    createdAt: new Date(Date.now() - index * 24 * 60 * 60 * 1000).toISOString(),
    items: order.items.map((item) => ({
      ...item,
      product: {
        ...item.product,
        price: item.product.offerPrice || item.product.price, // Ensure price exists
      },
    })),
  }));

  const fetchOrders = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Simulate API call with delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Use enhanced dummy data
      setOrders(enhancedDummyOrders);
    } catch (err) {
      console.error("Failed to fetch orders:", err);
      setError("Failed to load orders. Please try again.");
      toast.error("Failed to load orders");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "paid":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      case "shipped":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPaymentMethodDisplay = (paymentType) => {
    switch (paymentType.toLowerCase()) {
      case "razorpay":
        return "Online (Razorpay)";
      case "cod":
        return "Cash on Delivery";
      default:
        return paymentType;
    }
  };

  if (isLoading) {
    return (
      <div className="flex-1 h-[95vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 h-[95vh] flex items-center justify-center">
        <div className="text-center p-4 max-w-md">
          <p className="text-red-500 mb-4">{error}</p>
          <button
            onClick={fetchOrders}
            className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex-1 h-[95vh] flex items-center justify-center">
        <div className="text-center p-4 max-w-md">
          <img
            src={assets.empty_order}
            alt="No orders"
            className="w-40 h-40 mx-auto mb-4"
          />
          <h3 className="text-lg font-medium mb-2">No Orders Found</h3>
          <p className="text-gray-600">You haven't received any orders yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="no-scrollbar flex-1 h-[95vh] overflow-y-auto">
      <div className="md:p-8 p-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Order History</h2>
          <div className="text-sm text-gray-500">
            {orders.length} {orders.length === 1 ? "order" : "orders"} found
          </div>
        </div>

        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="p-4 md:p-5 grid grid-cols-1 md:grid-cols-12 gap-4">
                {/* Order Items */}
                <div className="md:col-span-4">
                  <div className="flex items-start gap-4">
                    <div className="bg-gray-100 p-2 rounded-lg">
                      <img
                        className="w-10 h-10 object-contain"
                        src={assets.box_icon}
                        alt="Order"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium mb-1">
                        Order #{order.orderId}
                      </h4>
                      <div className="space-y-1">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between">
                            <span className="text-sm">
                              {item.product?.name || "Unknown Product"}
                              <span className="text-primary ml-1">
                                ×{item.quantity}
                              </span>
                            </span>
                            <span className="text-sm font-medium">
                              {currency}
                              {(item.product?.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Customer Info */}
                <div className="md:col-span-3 text-sm">
                  <h5 className="font-medium mb-1">Customer</h5>
                  <p className="text-gray-800">
                    {order.address?.firstName || "N/A"}{" "}
                    {order.address?.lastName || ""}
                  </p>
                  <p className="text-gray-600 truncate">
                    {order.address?.street || ""}, {order.address?.city || ""}
                  </p>
                  <p className="text-gray-600">
                    {order.address?.phone || "N/A"}
                  </p>
                </div>

                {/* Order Info */}
                <div className="md:col-span-3 text-sm">
                  <h5 className="font-medium mb-1">Order Details</h5>
                  <p className="text-gray-600">
                    {new Date(order.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                  <p className="capitalize">
                    Method: {getPaymentMethodDisplay(order.paymentType)}
                  </p>
                  <span
                    className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </div>

                {/* Amount */}
                <div className="md:col-span-2 flex flex-col items-end">
                  <h5 className="font-medium mb-1">Total Amount</h5>
                  <p className="text-lg font-semibold">
                    {currency}
                    {order.amount.toFixed(2)}
                  </p>
                  <div className="mt-2 flex gap-2">
                    <button className="text-sm text-primary hover:text-primary-dark font-medium">
                      View Details
                    </button>
                    {order.paymentType === "cod" && !order.isPaid && (
                      <button
                        className="text-sm bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                        onClick={() =>
                          toast.success("COD order marked as paid")
                        }
                      >
                        Mark Paid
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Orders;
