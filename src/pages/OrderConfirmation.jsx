import PropTypes from "prop-types";
import { assets } from "../assets/assets";

const OrderConfirmation = ({ order, onContinueShopping }) => {
  return (
    <div className="container mx-auto px-4 py-8 mt-16">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-6">
        <div className="text-center mb-8">
          <img
            src="https://static.vecteezy.com/system/resources/previews/022/000/249/non_2x/hand-painted-approved-sign-free-png.png"
            alt="Success"
            className="w-20 h-20 mx-auto mb-4"
          />

          <h1 className="text-3xl font-medium text-green-600 mb-2">
            Order Placed Successfully!
          </h1>
          <p className="text-gray-600">
            Your order ID: <span className="font-medium">{order.orderId}</span>
          </p>
        </div>

        <div className="border border-gray-200 rounded-lg p-4 mb-6">
          <h2 className="text-xl font-medium mb-4">Order Summary</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <h3 className="text-sm font-medium text-gray-600 mb-1">
                Order Date
              </h3>
              <p>{new Date(order.orderDate).toLocaleString()}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-600 mb-1">
                Estimated Delivery
              </h3>
              <p>{order.estimatedDelivery}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-600 mb-1">
                Payment Method
              </h3>
              <p>{order.paymentMethod}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-600 mb-1">
                Order Status
              </h3>
              <p className="text-green-600 font-medium">{order.status}</p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Delivery Address
            </h3>
            <p className="font-medium">{order.address.name}</p>
            <p>
              {order.address.street}, {order.address.city}
            </p>
            <p>
              {order.address.state}, {order.address.country} -{" "}
              {order.address.pincode}
            </p>
            <p>Phone: {order.address.phone}</p>
          </div>
        </div>

        <div className="border border-gray-200 rounded-lg p-4 mb-6">
          <h2 className="text-xl font-medium mb-4">Order Items</h2>
          {order.products.map((product, index) => (
            <div
              key={index}
              className="flex items-center gap-4 py-3 border-b border-gray-100 last:border-0"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-16 h-16 object-cover rounded border"
              />
              <div className="flex-1">
                <p className="font-medium">{product.name}</p>
                <p className="text-sm text-gray-600">Qty: {product.quantity}</p>
              </div>
              <p className="font-medium">
                ${(product.price * product.quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 p-4 rounded-lg mb-6">
          <div className="flex justify-between text-lg font-medium mb-2">
            <span>Total Amount:</span>
            <span>${order.total.toFixed(2)}</span>
          </div>
          <p className="text-sm text-gray-600">Inclusive of all taxes</p>
        </div>

        <div className="text-center">
          <button
            onClick={onContinueShopping}
            className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-lg font-medium"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

OrderConfirmation.propTypes = {
  order: PropTypes.object.isRequired,
  onContinueShopping: PropTypes.func.isRequired,
};

export default OrderConfirmation;
