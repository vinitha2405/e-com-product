import React from 'react';
import { Link } from 'react-router-dom';

interface CategoryCardProps {
  name: string;
  slug: string;
  imageUrl?: string | null;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ name, slug, imageUrl }) => {
  return (
    <Link 
      to={`/products?category=${slug}`}
      className="category-card group"
    >
      <div className="aspect-square mb-3 rounded-lg overflow-hidden bg-muted">
        <img
          src={imageUrl || '/placeholder.svg'}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <h3 className="font-semibold text-foreground text-center group-hover:text-primary transition-colors">
        {name}
      </h3>
      <p className="text-sm text-primary text-center mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
        See more →
      </p>
    </Link>
  );
};

export default CategoryCard;
