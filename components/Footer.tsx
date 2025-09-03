
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-noir-primary border-t border-noir-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div className="mb-4 md:mb-0">
            <h3 className="text-lg font-bold text-noir-accent">Noir Collective</h3>
            <p className="text-sm text-gray-400 mt-1">Bold. Minimal. Timeless.</p>
          </div>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-noir-accent transition-colors">About Noir Collective</a>
            <a href="#" className="text-gray-400 hover:text-noir-accent transition-colors">Contact</a>
          </div>
        </div>
        <div className="mt-8 border-t border-noir-secondary pt-4 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Noir Collective. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
