
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { generateProductImage } from '../services/geminiService';

const ImageLoader: React.FC = () => (
    <div className="w-full aspect-square bg-noir-secondary animate-pulse flex items-center justify-center rounded-md">
      <svg className="w-12 h-12 text-gray-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
      </svg>
    </div>
  );

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const product = PRODUCTS.find(p => p.id === id);

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [imageUrl, setImageUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [notification, setNotification] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]);
      const fetchImage = async () => {
        setIsLoading(true);
        const url = await generateProductImage(product.generationPrompt);
        setImageUrl(url);
        setIsLoading(false);
      };
      fetchImage();
    }
  }, [product]);

  const handleAddToCart = () => {
    if (product && selectedSize) {
      addToCart(product, selectedSize);
      setNotification(`${product.name} added to cart!`);
      setTimeout(() => setNotification(''), 3000);
    }
  };

  if (!product) {
    return <div className="text-center py-20">Product not found.</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {notification && (
        <div className="fixed top-20 right-5 bg-green-500 text-white py-2 px-4 rounded-lg shadow-lg z-50">
          {notification}
        </div>
      )}
      <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-start">
        <div className="w-full">
            {isLoading ? <ImageLoader /> : <img src={imageUrl} alt={product.name} className="w-full h-auto object-cover rounded-lg shadow-2xl" />}
        </div>
        <div>
          <h1 className="text-3xl md:text-4xl font-black text-noir-accent mb-2">{product.name}</h1>
          <p className="text-2xl text-gray-300 mb-6">${product.price.toFixed(2)}</p>
          <p className="text-gray-400 leading-relaxed mb-8">{product.description}</p>
          
          <div className="mb-8">
            <h3 className="text-sm font-medium text-gray-300 mb-2">Select Size</h3>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 border rounded-md text-sm font-medium transition-colors duration-200 ${
                    selectedSize === size
                      ? 'bg-noir-accent text-noir-bg border-noir-accent'
                      : 'border-noir-secondary text-noir-text hover:border-noir-accent'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          
          <button 
            onClick={handleAddToCart}
            className="w-full bg-noir-accent text-noir-bg font-bold py-4 px-10 uppercase tracking-widest text-sm
                       transform transition-all duration-300 ease-in-out
                       hover:bg-white hover:shadow-lg hover:scale-105
                       active:scale-95 disabled:opacity-50"
            disabled={!selectedSize}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
