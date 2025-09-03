
import React from 'react';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../constants';
import { ProductType } from '../types';

const ClothingPage: React.FC = () => {
  const clothingProducts = PRODUCTS.filter(p => p.type === ProductType.Clothing);

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl md:text-4xl font-black tracking-wider uppercase text-noir-accent mb-8 border-b border-noir-secondary pb-4">
        Clothing
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
        {clothingProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ClothingPage;
