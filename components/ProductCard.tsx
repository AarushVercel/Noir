
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { generateProductImage } from '../services/geminiService';

interface ProductCardProps {
  product: Product;
}

const ImageLoader: React.FC = () => (
  <div className="absolute inset-0 bg-noir-secondary animate-pulse flex items-center justify-center">
    <svg className="w-10 h-10 text-gray-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
    </svg>
  </div>
);

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [imageUrl, setImageUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchImage = async () => {
      setIsLoading(true);
      const url = await generateProductImage(product.generationPrompt);
      setImageUrl(url);
      setIsLoading(false);
    };

    fetchImage();
  }, [product.generationPrompt]);

  return (
    <Link to={`/product/${product.id}`} className="group block overflow-hidden">
      <div className="relative aspect-square w-full bg-noir-primary overflow-hidden">
        {isLoading && <ImageLoader />}
        {!isLoading && imageUrl && (
          <img
            src={imageUrl}
            alt={product.name}
            className="object-cover w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
      </div>
      <div className="mt-3">
        <h3 className="text-sm text-noir-text group-hover:text-noir-accent transition-colors">{product.name}</h3>
        <p className="mt-1 text-lg font-medium text-noir-accent">${product.price.toFixed(2)}</p>
      </div>
    </Link>
  );
};

export default ProductCard;
