
import React from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <div className="relative h-[60vh] md:h-[75vh] flex items-center justify-center text-center text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/noir-hero/1800/1200" 
          alt="Noir Collective background"
          className="w-full h-full object-cover object-center filter grayscale brightness-50"
        />
        <div className="absolute inset-0 bg-black opacity-60"></div>
      </div>
      <div className="relative z-10 px-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-widest leading-tight">
          Noir Collective
        </h1>
        <p className="mt-4 text-lg md:text-2xl font-light tracking-wider">
          Bold. Minimal. Timeless.
        </p>
        <Link 
          to="/clothing" 
          className="mt-8 inline-block bg-noir-accent text-noir-bg font-bold py-3 px-10 uppercase tracking-widest text-sm
                     transform transition-all duration-300 ease-in-out
                     hover:bg-white hover:shadow-lg hover:scale-105
                     active:scale-95">
          Shop Now
        </Link>
      </div>
    </div>
  );
};

export default Hero;
