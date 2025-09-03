
import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../constants';
import { ProductType } from '../types';

const HomePage: React.FC = () => {
  const featuredClothing = PRODUCTS.filter(p => p.type === ProductType.Clothing).slice(0, 4);
  const featuredSneakers = PRODUCTS.filter(p => p.type === ProductType.Sneakers).slice(0, 4);

  return (
    <div>
      <Hero />
      <div className="py-16 sm:py-24">
        <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-noir-accent">Featured Clothing</h2>
            <Link to="/clothing" className="text-sm font-medium text-noir-text hover:text-noir-accent transition-colors">
                Shop All &rarr;
            </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
          {featuredClothing.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
      <div className="py-16 sm:py-24 border-t border-noir-secondary">
        <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-noir-accent">Latest Sneakers</h2>
            <Link to="/sneakers" className="text-sm font-medium text-noir-text hover:text-noir-accent transition-colors">
                Shop All &rarr;
            </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
          {featuredSneakers.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
