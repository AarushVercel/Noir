
import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ShoppingBagIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.658-.463 1.243-1.119 1.243H4.855c-.656 0-1.19-.585-1.12-1.243l1.263-12A1.125 1.125 0 0 1 6.115 7.5h11.77a1.125 1.125 0 0 1 1.12 1.007Z" />
  </svg>
);


const Navbar: React.FC = () => {
  const { cartCount } = useCart();

  const navLinkClasses = "relative text-sm font-medium text-noir-text hover:text-noir-accent transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-[-2px] after:w-full after:h-[1px] after:bg-noir-accent after:transform after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100";
  
  return (
    <header className="sticky top-0 bg-noir-bg/80 backdrop-blur-sm z-50 border-b border-noir-secondary">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-black tracking-widest text-noir-accent uppercase">
              Noir Collective
            </Link>
          </div>
          <div className="hidden md:flex md:items-center md:space-x-8">
            <NavLink to="/" className={({ isActive }) => `${navLinkClasses} ${isActive ? 'after:scale-x-100' : ''}`}>Home</NavLink>
            <NavLink to="/clothing" className={({ isActive }) => `${navLinkClasses} ${isActive ? 'after:scale-x-100' : ''}`}>Clothing</NavLink>
            <NavLink to="/sneakers" className={({ isActive }) => `${navLinkClasses} ${isActive ? 'after:scale-x-100' : ''}`}>Sneakers</NavLink>
          </div>
          <div className="flex items-center">
            <Link to="/cart" className="relative text-noir-text hover:text-noir-accent transition-colors duration-300">
              <ShoppingBagIcon className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 flex items-center justify-center h-5 w-5 rounded-full bg-noir-accent text-noir-bg text-xs font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
