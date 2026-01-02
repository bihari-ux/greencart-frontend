import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { assets, dummyAddress } from "../assets/assets";
import PropTypes from "prop-types";
import OrderConfirmation from "./OrderConfirmation";
import axios from "axios";

const Cart = () => {
  const {
    products,
    currency,
    getCartCount,
    removeFromCart,
    updateCartItem,
    cartItems,
    navigate,
    getCartAmount,
    clearCart,
    user,
  } = useAppContext();

  const [showAddress, setShowAddress] = useState(false);
  const [cartArray, setCartArray] = useState([]);
  const [address, setAddress] = useState(dummyAddress);
  const [selectedAddress, setSelectedAddress] = useState(dummyAddress[0]);
  const [paymentOption, setPaymentOption] = useState("COD");
  const [isLoading, setIsLoading] = useState(true);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isCartEmpty, setIsCartEmpty] = useState(false);
  const [newAddress, setNewAddress] = useState({
    name: "",
    street: "",
    city: "",
    state: "",
    country: "India",
    pincode: "",
    phone: "",
    isDefault: false,
  });
  const [showAddAddress, setShowAddAddress] = useState(false);

  const getCart = () => {
    let tempArray = [];
    for (const key in cartItems) {
      const product = products.find((item) => item._id === key);
      if (product) {
        tempArray.push({
          ...product,
          quantity: cartItems[key],
        });
      }
    }
    setCartArray(tempArray);
    setIsLoading(false);
    setIsCartEmpty(tempArray.length === 0);
  };

  const handleAddAddress = () => {
    // Basic validation
    if (
      !newAddress.name ||
      !newAddress.street ||
      !newAddress.city ||
      !newAddress.state ||
      !newAddress.pincode ||
      !newAddress.phone
    ) {
      alert("Please fill all required fields");
      return;
    }

    // Phone number validation
    if (!/^\d{10}$/.test(newAddress.phone)) {
      alert("Please enter a valid 10-digit phone number");
      return;
    }

    // Pincode validation
    if (!/^\d{6}$/.test(newAddress.pincode)) {
      alert("Please enter a valid 6-digit pincode");
      return;
    }

    const updatedAddress = {
      ...newAddress,
      id: `addr-${Date.now()}`,
    };

    setAddress([...address, updatedAddress]);
    setSelectedAddress(updatedAddress);
    setShowAddAddress(false);
    setNewAddress({
      name: "",
      street: "",
      city: "",
      state: "",
      country: "India",
      pincode: "",
      phone: "",
      isDefault: false,
    });
  };

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => {
        resolve(true);
      };
      script.onerror = () => {
        resolve(false);
      };
      document.body.appendChild(script);
    });
  };

  const displayRazorpay = async () => {
    const res = await loadRazorpayScript();

    if (!res) {
      alert("Razorpay SDK failed to load. Are you online?");
      return;
    }

    // Create order on your backend (simulated here)
    const orderAmount = (getCartAmount() * 1.02 * 100).toFixed(0); // in paise
    const orderId = `order_${Date.now()}`;

    // In a real app, you would make an API call to your backend to create an order
    const options = {
      key: "rzp_test_YOUR_TEST_KEY", // Replace with your test key
      amount: orderAmount,
      currency: "INR",
      name: "Your Store Name",
      description: "Payment for your order",
      image: "https://your-store-logo.png",
      order_id: orderId,
      handler: async function (response) {
        // Payment success handler
        console.log("Payment successful:", response);

        // In a real app, you would verify the payment signature on your backend
        await completeOrderAfterPayment();
      },
      prefill: {
        name: user?.name || "Customer",
        email: user?.email || "customer@example.com",
        contact: selectedAddress?.phone || "9999999999",
      },
      notes: {
        address: selectedAddress
          ? `${selectedAddress.street}, ${selectedAddress.city}`
          : "No address selected",
      },
      theme: {
        color: "#3399cc",
      },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.on("payment.failed", function (response) {
      alert(`Payment failed: ${response.error.description}`);
      console.error("Payment failed:", response.error);
    });
    paymentObject.open();
  };

  const completeOrderAfterPayment = async () => {
    try {
      // Generate order details
      const orderId = `ORD${Math.floor(Math.random() * 1000000)}`;
      const orderDate = new Date().toISOString();
      const estimatedDelivery = new Date(
        Date.now() + 5 * 24 * 60 * 60 * 1000
      ).toLocaleDateString();
      const items = cartArray.map((item) => ({
        id: item._id,
        name: item.name,
        quantity: item.quantity,
        price: item.offerPrice,
        image: item.image[0],
      }));

      const orderData = {
        orderId,
        orderDate,
        estimatedDelivery,
        products: items,
        address: selectedAddress,
        paymentMethod: paymentOption,
        subtotal: getCartAmount(),
        tax: getCartAmount() * 0.02,
        total: getCartAmount() * 1.02,
        status: "Confirmed",
      };

      console.log("Order placed:", orderData);

      // Clear the cart
      await clearCart();

      // Update local state
      setCartArray([]);
      setIsCartEmpty(true);

      // Show confirmation
      setOrderDetails(orderData);
      setShowConfirmation(true);
    } catch (error) {
      console.error("Order completion failed:", error);
      alert("Failed to complete order. Please contact support.");
    } finally {
      setIsPlacingOrder(false);
    }
  };

  const placeOrder = async () => {
    if (cartArray.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    if (!selectedAddress) {
      alert("Please select a delivery address");
      return;
    }

    setIsPlacingOrder(true);

    try {
      if (paymentOption === "Online") {
        await displayRazorpay();
      } else {
        // For COD or other non-online payment methods
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // Generate order details
        const orderId = `ORD${Math.floor(Math.random() * 1000000)}`;
        const orderDate = new Date().toISOString();
        const estimatedDelivery = new Date(
          Date.now() + 5 * 24 * 60 * 60 * 1000
        ).toLocaleDateString();
        const items = cartArray.map((item) => ({
          id: item._id,
          name: item.name,
          quantity: item.quantity,
          price: item.offerPrice,
          image: item.image[0],
        }));

        const orderData = {
          orderId,
          orderDate,
          estimatedDelivery,
          products: items,
          address: selectedAddress,
          paymentMethod: paymentOption,
          subtotal: getCartAmount(),
          tax: getCartAmount() * 0.02,
          total: getCartAmount() * 1.02,
          status: paymentOption === "COD" ? "Confirmed" : "Payment Pending",
        };

        console.log("Order placed:", orderData);

        // Clear the cart
        await clearCart();

        // Update local state
        setCartArray([]);
        setIsCartEmpty(true);

        // Show confirmation
        setOrderDetails(orderData);
        setShowConfirmation(true);
      }
    } catch (error) {
      console.error("Order placement failed:", error);
      alert("Failed to place order. Please try again.");
    } finally {
      setIsPlacingOrder(false);
    }
  };

  useEffect(() => {
    if (products.length > 0 && cartItems) {
      getCart();
    } else {
      setIsLoading(false);
      setIsCartEmpty(true);
    }
  }, [products, cartItems]);

  if (showConfirmation && orderDetails) {
    return (
      <OrderConfirmation
        order={orderDetails}
        onContinueShopping={() => navigate("/products")}
      />
    );
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 mt-16">
        <div className="animate-pulse space-y-8">
          <div className="h-8 w-48 bg-gray-200 rounded"></div>
          <div className="grid grid-cols-1 gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (
    isCartEmpty ||
    !products.length ||
    !cartItems ||
    Object.keys(cartItems).length === 0
  ) {
    return (
      <div className="container mx-auto px-4 py-8 mt-16 text-center">
        <h1 className="text-3xl font-medium mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-6">
          Looks like you haven't added any items to your cart yet
        </p>
        <button
          onClick={() => navigate("/products")}
          className="bg-primary text-white px-6 py-2 rounded hover:bg-primary-dark transition"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 mt-16">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items Section */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl md:text-3xl font-medium">
              Shopping Cart{" "}
              <span className="text-sm text-primary ml-2">
                ({getCartCount()} Items)
              </span>
            </h1>
            <button
              onClick={() => navigate("/products")}
              className="text-primary hover:underline flex items-center gap-1"
            >
              Continue Shopping
              <img
                src={assets.arrow_right_icon_colored}
                alt="arrow"
                className="w-4 h-4"
              />
            </button>
          </div>

          {/* Cart Items Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left pb-3 text-gray-600 font-medium">
                    Product
                  </th>
                  <th className="text-center pb-3 text-gray-600 font-medium">
                    Price
                  </th>
                  <th className="text-center pb-3 text-gray-600 font-medium">
                    Quantity
                  </th>
                  <th className="text-center pb-3 text-gray-600 font-medium">
                    Subtotal
                  </th>
                  <th className="text-center pb-3 text-gray-600 font-medium">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {cartArray.map((product) => (
                  <tr key={product._id} className="border-b border-gray-200">
                    <td className="py-4">
                      <div className="flex items-center gap-4">
                        <div
                          onClick={() => {
                            navigate(
                              `/products/${product.category.toLowerCase()}/${
                                product._id
                              }`
                            );
                            window.scrollTo(0, 0);
                          }}
                          className="cursor-pointer w-20 h-20 flex-shrink-0"
                        >
                          <img
                            className="w-full h-full object-cover rounded border border-gray-200"
                            src={product.image[0]}
                            alt={product.name}
                          />
                        </div>
                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-sm text-gray-500">
                            Weight: {product.weight || "N/A"}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="text-center">
                      {currency}
                      {product.offerPrice}
                    </td>
                    <td className="text-center">
                      <select
                        onChange={(e) =>
                          updateCartItem(product._id, Number(e.target.value))
                        }
                        value={product.quantity}
                        className="border border-gray-300 rounded px-2 py-1 outline-none"
                      >
                        {[...Array(10).keys()].map((num) => (
                          <option key={num + 1} value={num + 1}>
                            {num + 1}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="text-center">
                      {currency}
                      {(product.offerPrice * product.quantity).toFixed(2)}
                    </td>
                    <td className="text-center">
                      <button
                        onClick={() => removeFromCart(product._id)}
                        className="text-red-500 hover:text-red-700"
                        aria-label="Remove item"
                      >
                        <img
                          src={assets.remove_icon}
                          alt="remove"
                          className="w-5 h-5"
                        />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order Summary Section */}
        <div className="lg:w-96 w-full">
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h2 className="text-xl font-medium mb-4">Order Summary</h2>

            {/* Delivery Address */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-sm font-medium uppercase text-gray-600">
                  Delivery Address
                </h3>
                <button
                  onClick={() => setShowAddress(!showAddress)}
                  className="text-primary text-sm hover:underline"
                >
                  {selectedAddress ? "Change" : "Select"}
                </button>
              </div>

              {selectedAddress ? (
                <div className="bg-white p-3 rounded border border-gray-200">
                  <p className="font-medium text-gray-700">
                    {selectedAddress.name}
                  </p>
                  <p className="text-gray-700">
                    {selectedAddress.street}, {selectedAddress.city},{" "}
                    {selectedAddress.state}, {selectedAddress.country} -{" "}
                    {selectedAddress.pincode}
                  </p>
                  <p className="text-gray-700">
                    Phone: {selectedAddress.phone}
                  </p>
                </div>
              ) : (
                <p className="text-gray-500 italic">No address selected</p>
              )}

              {showAddress && (
                <div className="mt-2 bg-white border border-gray-200 rounded shadow-lg z-10 max-h-80 overflow-y-auto">
                  {address.map((addr, index) => (
                    <div
                      key={index}
                      onClick={() => {
                        setSelectedAddress(addr);
                        setShowAddress(false);
                      }}
                      className={`p-3 cursor-pointer hover:bg-gray-100 ${
                        selectedAddress?.street === addr.street
                          ? "bg-gray-100"
                          : ""
                      }`}
                    >
                      <p className="font-medium text-gray-700">{addr.name}</p>
                      <p className="text-gray-700">
                        {addr.street}, {addr.city}, {addr.state}, {addr.country}{" "}
                        - {addr.pincode}
                      </p>
                      <p className="text-gray-700">Phone: {addr.phone}</p>
                    </div>
                  ))}
                  <div
                    onClick={() => {
                      setShowAddress(false);
                      setShowAddAddress(true);
                    }}
                    className="p-3 text-primary cursor-pointer hover:bg-gray-100 text-center border-t border-gray-200"
                  >
                    + Add New Address
                  </div>
                </div>
              )}

              {showAddAddress && (
                <div className="mt-4 bg-white p-4 rounded-lg border border-gray-200 shadow-md">
                  <h3 className="text-lg font-medium mb-3">Add New Address</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name*
                      </label>
                      <input
                        type="text"
                        value={newAddress.name}
                        onChange={(e) =>
                          setNewAddress({ ...newAddress, name: e.target.value })
                        }
                        className="w-full border border-gray-300 rounded px-3 py-2"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Street Address*
                      </label>
                      <input
                        type="text"
                        value={newAddress.street}
                        onChange={(e) =>
                          setNewAddress({
                            ...newAddress,
                            street: e.target.value,
                          })
                        }
                        className="w-full border border-gray-300 rounded px-3 py-2"
                        placeholder="House no, building, street"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          City*
                        </label>
                        <input
                          type="text"
                          value={newAddress.city}
                          onChange={(e) =>
                            setNewAddress({
                              ...newAddress,
                              city: e.target.value,
                            })
                          }
                          className="w-full border border-gray-300 rounded px-3 py-2"
                          placeholder="City"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          State*
                        </label>
                        <input
                          type="text"
                          value={newAddress.state}
                          onChange={(e) =>
                            setNewAddress({
                              ...newAddress,
                              state: e.target.value,
                            })
                          }
                          className="w-full border border-gray-300 rounded px-3 py-2"
                          placeholder="State"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Pincode*
                        </label>
                        <input
                          type="text"
                          value={newAddress.pincode}
                          onChange={(e) =>
                            setNewAddress({
                              ...newAddress,
                              pincode: e.target.value,
                            })
                          }
                          className="w-full border border-gray-300 rounded px-3 py-2"
                          placeholder="6-digit pincode"
                          maxLength="6"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Phone*
                        </label>
                        <input
                          type="text"
                          value={newAddress.phone}
                          onChange={(e) =>
                            setNewAddress({
                              ...newAddress,
                              phone: e.target.value,
                            })
                          }
                          className="w-full border border-gray-300 rounded px-3 py-2"
                          placeholder="10-digit mobile number"
                          maxLength="10"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Country
                      </label>
                      <select
                        value={newAddress.country}
                        onChange={(e) =>
                          setNewAddress({
                            ...newAddress,
                            country: e.target.value,
                          })
                        }
                        className="w-full border border-gray-300 rounded px-3 py-2"
                      >
                        <option value="India">India</option>
                        <option value="USA">United States</option>
                        <option value="UK">United Kingdom</option>
                        <option value="Canada">Canada</option>
                      </select>
                    </div>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="defaultAddress"
                        checked={newAddress.isDefault}
                        onChange={(e) =>
                          setNewAddress({
                            ...newAddress,
                            isDefault: e.target.checked,
                          })
                        }
                        className="h-4 w-4 text-primary rounded"
                      />
                      <label
                        htmlFor="defaultAddress"
                        className="ml-2 text-sm text-gray-700"
                      >
                        Set as default address
                      </label>
                    </div>
                  </div>
                  <div className="flex justify-end gap-3 mt-4">
                    <button
                      onClick={() => setShowAddAddress(false)}
                      className="px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-100"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleAddAddress}
                      className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark"
                    >
                      Save Address
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Payment Method */}
            <div className="mb-6">
              <h3 className="text-sm font-medium uppercase text-gray-600 mb-2">
                Payment Method
              </h3>
              <select
                onChange={(e) => setPaymentOption(e.target.value)}
                value={paymentOption}
                className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="COD">Cash On Delivery</option>
                <option value="Online">Online Payment (Razorpay)</option>
                <option value="Wallet">Wallet</option>
                <option value="UPI">UPI</option>
              </select>
              {paymentOption === "COD" && (
                <p className="text-xs text-gray-500 mt-1">
                  Pay when you receive your order
                </p>
              )}
              {paymentOption === "Online" && (
                <p className="text-xs text-gray-500 mt-1">
                  Secure payment via Razorpay
                </p>
              )}
            </div>

            <hr className="border-gray-300 my-4" />

            {/* Order Total */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span>
                  {currency}
                  {getCartAmount().toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Delivery</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax (2%)</span>
                <span>
                  {currency}
                  {(getCartAmount() * 0.02).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between font-medium text-lg pt-2 border-t border-gray-300">
                <span>Total</span>
                <span>
                  {currency}
                  {(getCartAmount() * 1.02).toFixed(2)}
                </span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={placeOrder}
              disabled={isPlacingOrder}
              className={`w-full ${
                isPlacingOrder
                  ? "bg-gray-400"
                  : "bg-primary hover:bg-primary-dark"
              } text-white py-3 rounded-lg font-medium transition flex justify-center items-center`}
            >
              {isPlacingOrder ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Processing...
                </>
              ) : paymentOption === "COD" ? (
                "Place Order"
              ) : (
                "Proceed to Payment"
              )}
            </button>

            {/* Order Safety Info */}
            <div className="mt-4 p-3 bg-blue-50 rounded border border-blue-100">
              <div className="flex items-start gap-2">
                <img
                  src="https://png.pngtree.com/png-vector/20190116/ourmid/pngtree-vector-shield-icon-png-image_322145.jpg"
                  alt="safe"
                  className="w-5 h-5 mt-0.5"
                />
                <div>
                  <p className="text-sm font-medium text-blue-800">
                    Safe and Secure Checkout
                  </p>
                  <p className="text-xs text-blue-600">
                    Your information is protected by 256-bit SSL encryption
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Cart.propTypes = {
  products: PropTypes.array,
  currency: PropTypes.string,
  getCartCount: PropTypes.func,
  removeFromCart: PropTypes.func,
  updateCartItem: PropTypes.func,
  cartItems: PropTypes.object,
  navigate: PropTypes.func,
  getCartAmount: PropTypes.func,
  clearCart: PropTypes.func,
  user: PropTypes.object,
};

export default Cart;
