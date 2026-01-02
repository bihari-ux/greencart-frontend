import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProducts } from "../assets/assets";
import toast from "react-hot-toast";

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const currency = import.meta.env.VITE_CURRENCY;
  const navigate = useNavigate();

  // Initialize state from localStorage if available
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [isSeller, setIsSeller] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState(() => {
    const storedCart = localStorage.getItem("cartItems");
    return storedCart ? JSON.parse(storedCart) : {};
  });
  const [orderHistory, setOrderHistory] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch all products
  const fetchProducts = async () => {
    try {
      // In a real app, you would fetch from an API
      setProducts(dummyProducts);
    } catch (error) {
      toast.error("Failed to load products");
      console.error(error);
    }
  };

  // Add product to cart
  const addToCart = async (itemId) => {
    try {
      setCartItems((prev) => {
        const newCart = {
          ...prev,
          [itemId]: (prev[itemId] || 0) + 1,
        };
        localStorage.setItem("cartItems", JSON.stringify(newCart));
        return newCart;
      });
      toast.success("Added to cart");
    } catch (error) {
      toast.error("Failed to add to cart");
      console.error(error);
    }
  };

  // Clear cart completely
  const clearCart = () => {
    setCartItems({});
    localStorage.setItem("cartItems", JSON.stringify({}));
  };

  // Update cart item quantity
  const updateCartItem = async (itemId, quantity) => {
    try {
      if (quantity < 1) {
        removeFromCart(itemId);
        return;
      }

      setCartItems((prev) => {
        const newCart = {
          ...prev,
          [itemId]: quantity,
        };
        localStorage.setItem("cartItems", JSON.stringify(newCart));
        return newCart;
      });
      toast.success("Cart updated");
    } catch (error) {
      toast.error("Failed to update cart");
      console.error(error);
    }
  };

  // Remove product from cart
  const removeFromCart = async (itemId) => {
    try {
      setCartItems((prev) => {
        const newCart = { ...prev };
        delete newCart[itemId];
        localStorage.setItem("cartItems", JSON.stringify(newCart));
        return newCart;
      });
      toast.success("Removed from cart");
    } catch (error) {
      toast.error("Failed to remove from cart");
      console.error(error);
    }
  };

  // Get cart items count
  const getCartCount = () => {
    return Object.values(cartItems).reduce((total, count) => total + count, 0);
  };

  // Get cart total amount
  const getCartAmount = () => {
    let totalAmount = 0;

    for (const itemId in cartItems) {
      const product = products.find((p) => p._id === itemId);
      if (product) {
        totalAmount +=
          (product.offerPrice || product.price) * cartItems[itemId];
      }
    }

    return parseFloat(totalAmount.toFixed(2));
  };

  // Add order to history
  const addToOrderHistory = (order) => {
    setOrderHistory((prev) => [order, ...prev]);
  };

  // User logout
  const logout = () => {
    setUser(null);
    setIsSeller(false);
    localStorage.removeItem("user");
    toast.success("Logged out successfully");
  };

  // Persist user and cart to localStorage when they change
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    }
  }, [user]);

  // Fetch products on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  const value = {
    navigate,
    user,
    setUser,
    isSeller,
    setIsSeller,
    showUserLogin,
    setShowUserLogin,
    products,
    currency,
    addToCart,
    updateCartItem,
    removeFromCart,
    cartItems,
    clearCart,
    searchQuery,
    setSearchQuery,
    getCartCount,
    getCartAmount,
    addToOrderHistory,
    orderHistory,
    logout,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  return useContext(AppContext);
};
