import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Link, useParams, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import ProductCard from "../components/ProductCard";
import LoadingSpinner from "../components/LoadingSpinner";

const ProductDetails = () => {
  const { products, currency, addToCart, isLoading } = useAppContext();
  const { id } = useParams();
  const navigate = useNavigate();

  const [thumbnail, setThumbnail] = useState("");
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [mainImageLoading, setMainImageLoading] = useState(true);

  const product = products.find((item) => item._id === id);

  useEffect(() => {
    if (product) {
      setThumbnail(product?.image?.[0] || assets.placeholder_image);

      // Get related products from same category (excluding current product)
      const related = products
        .filter(
          (item) =>
            item.category === product.category &&
            item._id !== product._id &&
            item.inStock
        )
        .slice(0, 5);
      setRelatedProducts(related);
    }
  }, [products, product]);

  const handleBuyNow = async () => {
    if (!product.inStock) return;

    try {
      await addToCart(product._id);
      navigate("/cart");
    } catch (error) {
      console.error("Failed to add product to cart:", error);
      // Optionally show error message to user
    }
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] mt-16">
        <h2 className="text-2xl font-medium">Product Not Found</h2>
        <div className="w-16 h-1 bg-primary rounded-full mt-2"></div>
        <button
          onClick={() => navigate("/products")}
          className="mt-6 px-6 py-2 bg-primary text-white rounded hover:bg-primary-dull transition"
        >
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="mt-12 px-4 max-w-7xl mx-auto">
      {/* Breadcrumb Navigation */}
      <nav className="text-sm text-gray-600 mb-6">
        <Link to="/" className="hover:text-primary">
          Home
        </Link>{" "}
        /
        <Link to="/products" className="hover:text-primary">
          {" "}
          Products
        </Link>{" "}
        /
        <Link
          to={`/products/${product.category.toLowerCase()}`}
          className="hover:text-primary"
        >
          {product.category}
        </Link>{" "}
        /<span className="text-primary"> {product.name}</span>
      </nav>

      {/* Product Main Section */}
      <div className="flex flex-col lg:flex-row gap-8 md:gap-12">
        {/* Product Images */}
        <div className="flex flex-col-reverse md:flex-row gap-4 w-full lg:w-1/2">
          {/* Thumbnails */}
          <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0">
            {product.image.map((image, index) => (
              <div
                key={index}
                onClick={() => setThumbnail(image)}
                className={`border-2 rounded overflow-hidden cursor-pointer transition min-w-[80px] ${
                  thumbnail === image ? "border-primary" : "border-gray-200"
                }`}
              >
                <img
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-20 h-20 object-cover"
                  onError={(e) => {
                    e.target.src = assets.placeholder_image;
                  }}
                />
              </div>
            ))}
          </div>

          {/* Main Image */}
          <div className="relative border border-gray-200 rounded-lg overflow-hidden w-full aspect-square">
            {mainImageLoading && (
              <div className="absolute inset-0 bg-gray-100 animate-pulse"></div>
            )}
            <img
              src={thumbnail}
              alt={product.name}
              className="w-full h-full object-contain p-4"
              onLoad={() => setMainImageLoading(false)}
              onError={(e) => {
                e.target.src = assets.placeholder_image;
                setMainImageLoading(false);
              }}
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="w-full lg:w-1/2">
          <h1 className="text-2xl md:text-3xl font-bold">{product.name}</h1>

          {/* Ratings */}
          <div className="flex items-center mt-2 gap-1">
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <img
                  key={i}
                  src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                  alt="Rating star"
                  className="w-4 h-4"
                />
              ))}
            <span className="text-sm text-gray-500 ml-2">
              (4 customer reviews)
            </span>
          </div>

          {/* Pricing */}
          <div className="mt-6">
            {product.price > product.offerPrice && (
              <p className="text-gray-500 line-through">
                MRP: {currency}
                {product.price.toFixed(2)}
              </p>
            )}
            <p className="text-2xl font-bold text-primary">
              {currency}
              {product.offerPrice.toFixed(2)}
            </p>
            <p className="text-sm text-gray-500">(inclusive of all taxes)</p>
            {product.discount > 0 && (
              <span className="inline-block mt-1 px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                Save {product.discount}%
              </span>
            )}
          </div>

          {/* Product Description */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Product Details</h3>
            <ul className="list-disc pl-5 space-y-1 text-gray-700">
              {product.description.map((desc, index) => (
                <li key={index}>{desc}</li>
              ))}
            </ul>
          </div>

          {/* Stock Status */}
          <div className="mt-4">
            {product.inStock ? (
              <p className="text-green-600">In Stock</p>
            ) : (
              <p className="text-red-600">Out of Stock</p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button
              onClick={() => addToCart(product._id)}
              disabled={!product.inStock}
              className={`flex-1 py-3 px-6 rounded font-medium transition ${
                product.inStock
                  ? "bg-gray-900 text-white hover:bg-gray-800"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              Add to Cart
            </button>
            <button
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className={`flex-1 py-3 px-6 rounded font-medium transition ${
                product.inStock
                  ? "bg-primary text-white hover:bg-primary-dull"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold">You May Also Like</h2>
            <div className="w-16 h-1 bg-primary rounded-full mx-auto mt-2"></div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {relatedProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
          <div className="text-center mt-8">
            <button
              onClick={() => navigate("/products")}
              className="px-8 py-2.5 border border-primary text-primary rounded hover:bg-primary hover:text-white transition"
            >
              View All Products
            </button>
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;
