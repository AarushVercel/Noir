
import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const TrashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.067-2.09 1.02-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
  </svg>
);


const CartPage: React.FC = () => {
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl md:text-4xl font-black tracking-wider uppercase text-noir-accent mb-8 border-b border-noir-secondary pb-4">
        Shopping Cart
      </h1>
      {cartItems.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400 mb-4">Your cart is empty.</p>
          <Link 
            to="/" 
            className="inline-block bg-noir-accent text-noir-bg font-bold py-3 px-10 uppercase tracking-widest text-sm
                       transform transition-all duration-300 ease-in-out
                       hover:bg-white hover:shadow-lg hover:scale-105">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <ul role="list" className="divide-y divide-noir-secondary">
              {cartItems.map((item) => (
                <li key={`${item.id}-${item.selectedSize}`} className="flex py-6">
                  <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-noir-secondary">
                    {/* In a real app, we'd fetch the generated image, but for simplicity we use a placeholder */}
                    <img
                      src={`https://picsum.photos/seed/${item.id}/200/200`}
                      alt={item.name}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  <div className="ml-4 flex flex-1 flex-col">
                    <div>
                      <div className="flex justify-between text-base font-medium text-noir-text">
                        <h3><Link to={`/product/${item.id}`} className="hover:text-noir-accent">{item.name}</Link></h3>
                        <p className="ml-4">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                      <p className="mt-1 text-sm text-gray-400">Size: {item.selectedSize}</p>
                    </div>
                    <div className="flex flex-1 items-end justify-between text-sm">
                      <div className="flex items-center border border-noir-secondary rounded-md">
                        <button onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)} className="px-2 py-1 text-lg">-</button>
                        <span className="px-3 py-1">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)} className="px-2 py-1 text-lg">+</button>
                      </div>

                      <div className="flex">
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id, item.selectedSize)}
                          className="font-medium text-gray-500 hover:text-red-400 transition-colors"
                        >
                          <TrashIcon className="h-5 w-5"/>
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-lg border border-noir-secondary bg-noir-primary p-6">
              <h2 className="text-lg font-medium text-noir-accent">Order summary</h2>
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-gray-400">Subtotal</dt>
                  <dd className="text-sm font-medium text-noir-text">${subtotal.toFixed(2)}</dd>
                </div>
                <div className="flex items-center justify-between border-t border-noir-secondary pt-4">
                  <dt className="text-base font-medium text-noir-accent">Order total</dt>
                  <dd className="text-base font-medium text-noir-accent">${subtotal.toFixed(2)}</dd>
                </div>
              </div>
              <div className="mt-6">
                <button
                  className="w-full bg-noir-accent text-noir-bg font-bold py-3 px-4 uppercase tracking-widest text-sm
                  transform transition-all duration-300 ease-in-out
                  hover:bg-white hover:shadow-lg hover:scale-105
                  active:scale-95">
                  Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
