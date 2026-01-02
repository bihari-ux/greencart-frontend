import React from "react";
import { useAppContext } from "../context/AppContext";

const Login = () => {
  const [state, setState] = React.useState("login"); // login or register
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [profileImage, setProfileImage] = React.useState(null);
  const [previewImage, setPreviewImage] = React.useState("");

  const { setShowUserLogin, setUser } = useAppContext();

  // Handle image select & preview
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setProfileImage(file);

    // Preview image URL
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // Convert image file to base64 string for storage/mock upload
  const convertImageToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  // Mock signup: save user to localStorage with image base64
  const mockSignup = async (userData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Save user to localStorage
        localStorage.setItem("user", JSON.stringify(userData));

        // Add user to users list
        const users = JSON.parse(localStorage.getItem("users") || "[]");
        users.push(userData);
        localStorage.setItem("users", JSON.stringify(users));

        resolve(userData);
      }, 1000);
    });
  };

  // Mock login: find user by email+password from localStorage
  const mockLogin = async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem("users") || "[]");
        const user = users.find(
          (u) => u.email === email && u.password === password
        );
        if (user) {
          localStorage.setItem("user", JSON.stringify(user));
          resolve(user);
        } else {
          reject(new Error("Invalid email or password"));
        }
      }, 1000);
    });
  };

  // Form submit handler
  const onsubmithandler = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (state === "register") {
        let imageBase64 = "";

        if (profileImage) {
          imageBase64 = await convertImageToBase64(profileImage);
        } else {
          // Default avatar URL if no image chosen
          imageBase64 = `https://ui-avatars.com/api/?name=${encodeURIComponent(
            name
          )}&background=random`;
        }

        const userData = {
          name,
          email,
          password,
          profileImage: imageBase64,
        };

        const newUser = await mockSignup(userData);
        setUser(newUser);
        setShowUserLogin(false);
      } else {
        const user = await mockLogin(email, password);
        setUser(user);
        setShowUserLogin(false);
      }
    } catch (err) {
      setError(err.message || "An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={() => setShowUserLogin(false)}
      className="fixed inset-0 z-30 flex items-center justify-center bg-black/50 text-gray-600"
    >
      <form
        onSubmit={onsubmithandler}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col gap-4 bg-white p-8 rounded-lg shadow-xl w-80 sm:w-[352px]"
      >
        <h2 className="text-2xl font-medium text-center mb-4">
          <span className="text-primary">User</span>{" "}
          {state === "login" ? "Login" : "Sign Up"}
        </h2>

        {error && (
          <div className="bg-red-100 text-red-600 p-2 rounded text-center">
            {error}
          </div>
        )}

        {state === "register" && (
          <>
            <div>
              <label className="block font-medium mb-1">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Type your name"
                className="w-full p-2 border border-gray-300 rounded outline-primary"
                required
              />
            </div>

            <div>
              <label className="block font-medium mb-1">Profile Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full p-2 border border-gray-300 rounded outline-primary"
              />
              {previewImage && (
                <img
                  src={previewImage}
                  alt="Preview"
                  className="w-10 h-10 mt-2 rounded-full object-cover"
                />
              )}
            </div>
          </>
        )}

        <div>
          <label className="block font-medium mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Type your email"
            className="w-full p-2 border border-gray-300 rounded outline-primary"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Type your password"
            className="w-full p-2 border border-gray-300 rounded outline-primary"
            minLength={6}
            required
          />
        </div>

        <p className="text-center">
          {state === "register" ? (
            <>
              Already have account?{" "}
              <span
                onClick={() => setState("login")}
                className="text-primary cursor-pointer"
              >
                Click here to login
              </span>
            </>
          ) : (
            <>
              Create account?{" "}
              <span
                onClick={() => setState("register")}
                className="text-primary cursor-pointer"
              >
                Click here to sign up
              </span>
            </>
          )}
        </p>

        <button
          type="submit"
          disabled={loading}
          className={`bg-primary text-white py-2 rounded hover:bg-primary-dull transition ${
            loading ? "opacity-70 cursor-not-allowed" : "cursor-pointer"
          }`}
        >
          {loading
            ? "Processing..."
            : state === "register"
            ? "Create Account"
            : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
