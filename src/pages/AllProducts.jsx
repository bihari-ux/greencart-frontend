import React, { useEffect, useState, useMemo } from "react";
import { useAppContext } from "../context/AppContext";
import ProductCard from "../components/ProductCard";
import PropTypes from "prop-types";

const AllProducts = () => {
  const { products, searchQuery } = useAppContext();
  const [isLoading, setIsLoading] = useState(true);

  // Memoized filtered products for better performance
  const filteredProducts = useMemo(() => {
    if (!products) return [];

    return searchQuery.length > 0
      ? products.filter(
          (product) =>
            product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
            product.inStock
        )
      : products.filter((product) => product.inStock);
  }, [products, searchQuery]);

  useEffect(() => {
    // Simulate loading state if products aren't available immediately
    if (products) {
      setIsLoading(false);
    }
  }, [products]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-8">
          <div className="h-8 w-48 bg-gray-200 rounded"></div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="h-64 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="container mx-auto px-4 py-8">
      <header className="mb-10">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 uppercase tracking-wide">
          All Products
        </h2>
        <div className="w-20 h-1 bg-primary rounded-full mt-2"></div>
      </header>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <h3 className="text-xl text-gray-600 font-medium">
            {searchQuery
              ? `No products found matching "${searchQuery}"`
              : "No products available at the moment"}
          </h3>
          <p className="text-gray-500 mt-2">
            Please check back later or try a different search term
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={`${product.id}-${product.name}`}
              product={product}
            />
          ))}
        </div>
      )}
    </section>
  );
};

AllProducts.propTypes = {
  products: PropTypes.array,
  searchQuery: PropTypes.string,
};

export default AllProducts;
