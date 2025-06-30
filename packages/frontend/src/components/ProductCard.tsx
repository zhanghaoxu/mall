import { Link } from 'react-router-dom';
import { Product } from '@mall/shared';
import { formatPrice } from '@mall/shared';
import { useCartStore } from '../store/cart.store';
import { useAuthStore } from '../store/auth.store';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  
  const handleAddToCart = () => {
    addItem({ productId: product.id, quantity: 1 });
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <Link to={`/products/${product.id}`}>
          <h3 className="text-lg font-semibold text-gray-800 hover:text-blue-600">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-gray-600 text-sm line-clamp-2">
          {product.description}
        </p>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">
            {formatPrice(product.price)}
          </span>
          <span className="text-sm text-gray-500">
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </span>
        </div>
        <div className="mt-4">
          {isAuthenticated ? (
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`w-full btn ${
                product.stock > 0 ? 'btn-primary' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>
          ) : (
            <Link to="/login" className="w-full btn btn-primary block text-center">
              Login to Buy
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;