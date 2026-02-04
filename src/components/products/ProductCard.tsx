import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number | null;
  imageUrl?: string | null;
  rating?: number;
  reviewsCount?: number;
  isFeatured?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  price,
  originalPrice,
  imageUrl,
  rating = 0,
  reviewsCount = 0,
  isFeatured,
}) => {
  const { addToCart } = useCart();
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(id);
  };

  return (
    <Link to={`/product/${id}`} className="card-product group animate-fade-in">
      <div className="relative aspect-square bg-muted overflow-hidden">
        <img
          src={imageUrl || '/placeholder.svg'}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {discount > 0 && (
          <span className="absolute top-2 left-2 deal-badge">
            {discount}% OFF
          </span>
        )}
        {isFeatured && (
          <span className="absolute top-2 right-2 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded">
            Featured
          </span>
        )}
      </div>

      <div className="p-4 space-y-2">
        <h3 className="font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors min-h-[2.5rem]">
          {name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <div className="flex items-center rating-stars">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < Math.floor(rating) ? 'fill-current' : 'fill-muted stroke-muted-foreground'}`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">({reviewsCount.toLocaleString()})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="price-current">₹{price.toLocaleString()}</span>
          {originalPrice && (
            <span className="price-original">₹{originalPrice.toLocaleString()}</span>
          )}
        </div>

        {/* Prime badge */}
        <p className="prime-badge">prime</p>

        {/* Add to cart */}
        <Button
          variant="cta"
          size="sm"
          className="w-full mt-2"
          onClick={handleAddToCart}
        >
          <ShoppingCart className="w-4 h-4 mr-1" />
          Add to Cart
        </Button>
      </div>
    </Link>
  );
};

export default ProductCard;
