import React, { useState, useEffect } from "react";
import { assets, categories } from "../../assets/assets";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddProduct = () => {
  const [files, setFiles] = useState(Array(4).fill(null));
  const [previews, setPreviews] = useState(Array(4).fill(null));
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [offerPrice, setOfferPrice] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Cleanup previews
  useEffect(() => {
    return () => {
      previews.forEach((url) => {
        if (url) URL.revokeObjectURL(url);
      });
    };
  }, [previews]);

  const handleImageChange = (e, index) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.match("image.*")) {
      toast.error("Please select a valid image file.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image size must be less than 2MB.");
      return;
    }

    const updatedFiles = [...files];
    const updatedPreviews = [...previews];

    updatedFiles[index] = file;
    updatedPreviews[index] = URL.createObjectURL(file);

    setFiles(updatedFiles);
    setPreviews(updatedPreviews);
  };

  const removeImage = (index) => {
    const updatedFiles = [...files];
    const updatedPreviews = [...previews];

    updatedFiles[index] = null;
    if (updatedPreviews[index]) URL.revokeObjectURL(updatedPreviews[index]);
    updatedPreviews[index] = null;

    setFiles(updatedFiles);
    setPreviews(updatedPreviews);
  };

  const validateForm = () => {
    if (!name.trim()) return toast.error("Product name is required") || false;
    if (!description.trim())
      return toast.error("Description is required") || false;
    if (description.length < 20)
      return toast.error("Description must be at least 20 characters") || false;
    if (!category) return toast.error("Please select a category") || false;
    if (!price || isNaN(price) || Number(price) <= 0)
      return toast.error("Enter a valid price") || false;
    if (
      offerPrice &&
      (isNaN(offerPrice) || Number(offerPrice) >= Number(price))
    ) {
      return (
        toast.error("Offer price must be less than regular price") || false
      );
    }
    if (files.every((file) => file === null))
      return toast.error("Upload at least one image") || false;

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("price", price);
      formData.append("offerPrice", offerPrice || "");

      files.forEach((file, index) => {
        if (file) formData.append(`image${index}`, file);
      });

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setName("");
      setDescription("");
      setCategory("");
      setPrice("");
      setOfferPrice("");
      setFiles(Array(4).fill(null));
      setPreviews(Array(4).fill(null));

      toast.success("Product added successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to add product. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="no-scrollbar flex-1 h-[95vh] overflow-y-auto flex flex-col justify-between">
      <form
        onSubmit={handleSubmit}
        className="md:p-10 p-4 space-y-5 max-w-lg mx-auto w-full"
      >
        {/* Product Image Upload */}
        <div>
          <p className="text-base font-medium">Product Images</p>
          <p className="text-sm text-gray-500 mb-2">Upload up to 4 images</p>
          <div className="flex flex-wrap items-center gap-3 mt-2">
            {Array(4)
              .fill("")
              .map((_, index) => (
                <div key={index} className="relative group">
                  <label htmlFor={`image${index}`}>
                    <input
                      type="file"
                      id={`image${index}`}
                      accept="image/*"
                      hidden
                      onChange={(e) => handleImageChange(e, index)}
                    />
                    <img
                      src={previews[index] || assets.upload_area}
                      alt={`Upload slot ${index + 1}`}
                      className="max-w-24 cursor-pointer border border-gray-200 rounded"
                    />
                  </label>
                  {files[index] && (
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
          </div>
        </div>

        {/* Product Name */}
        <div className="flex flex-col gap-1">
          <label htmlFor="product-name" className="text-base font-medium">
            Product Name *
          </label>
          <input
            type="text"
            id="product-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter product name"
            className="outline-none py-2.5 px-3 rounded border border-gray-300 focus:border-primary"
          />
        </div>

        {/* Product Description */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="product-description"
            className="text-base font-medium"
          >
            Product Description *
          </label>
          <textarea
            id="product-description"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter at least 20 characters"
            className="outline-none py-2.5 px-3 rounded border border-gray-300 focus:border-primary resize-none"
          />
        </div>

        {/* Category Select */}
        <div className="flex flex-col gap-1">
          <label htmlFor="category" className="text-base font-medium">
            Category *
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="outline-none py-2.5 px-3 rounded border border-gray-300 focus:border-primary"
          >
            <option value="">Select Category</option>
            {categories.map((item, index) => (
              <option key={index} value={item.path}>
                {item.path}
              </option>
            ))}
          </select>
        </div>

        {/* Price and Offer Price */}
        <div className="flex items-center gap-5 flex-wrap">
          <div className="flex-1 flex flex-col gap-1 min-w-[150px]">
            <label htmlFor="price" className="text-base font-medium">
              Price (₹) *
            </label>
            <input
              type="number"
              id="price"
              min="1"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter price"
              className="outline-none py-2.5 px-3 rounded border border-gray-300 focus:border-primary"
            />
          </div>
          <div className="flex-1 flex flex-col gap-1 min-w-[150px]">
            <label htmlFor="offer-price" className="text-base font-medium">
              Offer Price (₹)
            </label>
            <input
              type="number"
              id="offer-price"
              min="0"
              step="0.01"
              value={offerPrice}
              onChange={(e) => setOfferPrice(e.target.value)}
              placeholder="Optional"
              className="outline-none py-2.5 px-3 rounded border border-gray-300 focus:border-primary"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-3 bg-primary text-white font-medium rounded hover:bg-primary-dark transition-colors ${
            isLoading ? "opacity-70 cursor-not-allowed" : ""
          }`}
        >
          {isLoading ? "Adding Product..." : "ADD PRODUCT"}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
