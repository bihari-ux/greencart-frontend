import React, { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { useParams } from "react-router-dom";
import { categories } from "../assets/assets";
import ProductCard from "../components/ProductCard";
import LoadingSpinner from "../components/LoadingSpinner"; // Assume you have a loading spinner component

const ProductCategory = () => {
  const { products, isLoading } = useAppContext();
  const { category } = useParams();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchCategory, setSearchCategory] = useState(null);

  useEffect(() => {
    // Find the category details
    const foundCategory = categories.find(
      (item) => item.path.toLowerCase() === category?.toLowerCase()
    );
    setSearchCategory(foundCategory || null);

    // Filter products when products or category changes
    if (products && category) {
      const filtered = products.filter(
        (product) => product.category?.toLowerCase() === category.toLowerCase()
      );
      setFilteredProducts(filtered);
    }
  }, [products, category]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="mt-16 px-4">
      {searchCategory ? (
        <div className="mb-8">
          <div className="flex flex-col items-start w-max">
            <h1 className="text-2xl md:text-3xl font-semibold">
              {searchCategory.text.toUpperCase()}
            </h1>
            <div className="w-16 h-1 bg-primary rounded-full mt-1"></div>
          </div>
          <p className="text-gray-500 mt-2">
            {filteredProducts.length} products available
          </p>
        </div>
      ) : (
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-semibold">
            Category Not Found
          </h1>
          <div className="w-16 h-1 bg-primary rounded-full mt-1"></div>
        </div>
      )}

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              className="h-full"
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center min-h-[50vh]">
          <p className="text-xl font-medium text-gray-600 text-center">
            {searchCategory
              ? "No products found in this category"
              : "The requested category does not exist"}
          </p>
          <div className="w-16 h-0.5 bg-primary rounded-full mt-3"></div>
        </div>
      )}
    </div>
  );
};

export default ProductCategory;
