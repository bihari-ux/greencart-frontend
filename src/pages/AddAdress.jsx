import React, { useState } from "react";
import { assets } from "../assets/assets";
import PropTypes from "prop-types";

// Reusable Input Component
const InputField = ({
  type,
  placeholder,
  name,
  handleChange,
  value,
  required = true,
}) => (
  <input
    type={type}
    placeholder={placeholder}
    name={name}
    onChange={handleChange}
    value={value}
    required={required}
    className="w-full px-4 py-3 border border-gray-300 rounded-md outline-none text-gray-700 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
    aria-label={placeholder}
  />
);

InputField.propTypes = {
  type: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  handleChange: PropTypes.func.isRequired,
  value: PropTypes.string.isRequired,
  required: PropTypes.bool,
};

const AddAddress = () => {
  const [address, setAddress] = useState({
    firstName: "",
    lastName: "",
    street: "",
    city: "",
    state: "",
    country: "",
    zipCode: "",
    phoneNumber: "",
    email: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Address Submitted:", address);
      // Reset form after successful submission
      setAddress({
        firstName: "",
        lastName: "",
        street: "",
        city: "",
        state: "",
        country: "",
        zipCode: "",
        phoneNumber: "",
        email: "",
      });
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <header className="mb-8">
        <h1 className="text-2xl md:text-3xl font-light text-gray-800">
          Add Shipping{" "}
          <span className="font-semibold text-primary">Address</span>
        </h1>
        <p className="text-gray-600 mt-2">
          Please fill in your shipping details
        </p>
      </header>

      <div className="flex flex-col lg:flex-row gap-12">
        <div className="lg:flex-1">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                handleChange={handleChange}
                value={address.firstName}
                name="firstName"
                type="text"
                placeholder="First Name"
              />
              <InputField
                handleChange={handleChange}
                value={address.lastName}
                name="lastName"
                type="text"
                placeholder="Last Name"
              />
            </div>

            <InputField
              handleChange={handleChange}
              value={address.street}
              name="street"
              type="text"
              placeholder="Street Address"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                handleChange={handleChange}
                value={address.city}
                name="city"
                type="text"
                placeholder="City"
              />
              <InputField
                handleChange={handleChange}
                value={address.state}
                name="state"
                type="text"
                placeholder="State/Province"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                handleChange={handleChange}
                value={address.country}
                name="country"
                type="text"
                placeholder="Country"
              />
              <InputField
                handleChange={handleChange}
                value={address.zipCode}
                name="zipCode"
                type="text"
                placeholder="Postal/Zip Code"
                pattern="\d*"
              />
            </div>

            <InputField
              handleChange={handleChange}
              value={address.phoneNumber}
              name="phoneNumber"
              type="tel"
              placeholder="Phone Number"
              pattern="[0-9]*"
            />

            <InputField
              handleChange={handleChange}
              value={address.email}
              name="email"
              type="email"
              placeholder="Email Address"
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-3 px-6 rounded-md text-white font-medium text-lg transition-colors
                ${
                  isSubmitting
                    ? "bg-primary-light cursor-not-allowed"
                    : "bg-primary hover:bg-primary-dark"
                }
              `}
              aria-busy={isSubmitting}
            >
              {isSubmitting ? "Saving..." : "Save Address"}
            </button>
          </form>
        </div>

        <div className="lg:w-1/3 flex justify-center">
          <img
            src={assets.add_address_iamge}
            alt="Illustration of address location"
            className="max-w-md w-full h-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
};
 
export default AddAddress;
