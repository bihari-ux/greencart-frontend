import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";

const SellerLogin = () => {
  const { isSeller, setIsSeller, navigate, setSeller } = useAppContext();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Sample admin data (in a real app, this would come from your backend)
  const adminData = {
    name: "Admin User",
    email: "admin@example.com",
    image: assets.admin_profile, // or use a URL
    role: "Super Admin",
  };

  useEffect(() => {
    if (isSeller) {
      navigate("/seller");
    }
  }, [isSeller]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // In a real app, you would make an API call here
      // const response = await axios.post('/api/seller/login', { email, password });

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Basic validation
      if (!email || !password) {
        throw new Error("Please fill all fields");
      }

      if (password.length < 6) {
        throw new Error("Password must be at least 6 characters");
      }

      // Mock successful login
      setIsSeller(true);
      setSeller({
        ...adminData,
        token: "mock-seller-token", // In real app, this comes from API
      });

      navigate("/seller");
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    !isSeller && (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <form onSubmit={onSubmit} className="w-full max-w-md">
          <div className="flex flex-col gap-5 mx-auto items-start p-8 py-12 bg-white rounded-lg shadow-xl border border-gray-200">
            <div className="flex flex-col items-center w-full gap-3 mb-4">
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-primary">
                <img
                  src={adminData.image}
                  alt="Admin"
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="text-2xl font-semibold">
                <span className="text-primary">Seller</span> Portal
              </h2>
              <p className="text-gray-500 text-sm">
                Login to manage your products and orders
              </p>
            </div>

            {error && (
              <div className="w-full p-3 bg-red-50 text-red-600 text-sm rounded-md">
                {error}
              </div>
            )}

            <div className="w-full">
              <label className="block text-gray-700 mb-1">Email</label>
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                type="email"
                placeholder="admin@example.com"
                className="border border-gray-300 rounded w-full p-2.5 mt-1 outline-primary focus:ring-2 focus:ring-primary/50"
                required
              />
            </div>

            <div className="w-full">
              <label className="block text-gray-700 mb-1">Password</label>
              <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                type="password"
                placeholder="Enter Password"
                className="border border-gray-300 rounded w-full p-2.5 mt-1 outline-primary focus:ring-2 focus:ring-primary/50"
                required
                minLength="6"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-md font-medium mt-2 ${
                loading
                  ? "bg-primary/70 cursor-not-allowed"
                  : "bg-primary hover:bg-primary-dark"
              } text-white transition`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5 text-white"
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
                  Authenticating...
                </span>
              ) : (
                "Login"
              )}
            </button>

            <div className="w-full pt-4 border-t border-gray-200 mt-4 text-center text-sm text-gray-500">
              <p>Contact support if you forgot your credentials</p>
            </div>
          </div>
        </form>
      </div>
    )
  );
};

export default SellerLogin;
