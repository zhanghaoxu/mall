import { useQuery } from 'react-query';
import { Link } from 'react-router-dom';
import { getProducts } from '../api';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const { data, isLoading, error } = useQuery('featuredProducts', () =>
    getProducts()
  );
  
  return (
    <div>
      <div className="bg-blue-600 text-white py-12 px-4 sm:px-6 lg:px-8 rounded-lg mb-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Welcome to Mall
          </h1>
          <p className="mt-4 text-xl">
            Your one-stop shop for all your shopping needs. Browse our wide selection of products and enjoy fast shipping.
          </p>
          <div className="mt-8">
            <Link
              to="/products"
              className="inline-block bg-white text-blue-600 px-5 py-3 rounded-md font-medium hover:bg-blue-50"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </div>
      
      <div className="my-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Featured Products</h2>
        
        {isLoading ? (
          <div className="text-center py-8">
            <p className="text-gray-500">Loading products...</p>
          </div>
        ) : error ? (
          <div className="text-center py-8">
            <p className="text-red-500">Error loading products. Please try again later.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data?.products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
        
        <div className="mt-8 text-center">
          <Link
            to="/products"
            className="inline-block text-blue-600 font-medium hover:text-blue-800"
          >
            View All Products →
          </Link>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Fast Shipping</h3>
          <p className="text-gray-600">Get your products delivered quickly and reliably.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Secure Payments</h3>
          <p className="text-gray-600">Your payment information is always safe with us.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">24/7 Support</h3>
          <p className="text-gray-600">Our customer service team is always here to help.</p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;