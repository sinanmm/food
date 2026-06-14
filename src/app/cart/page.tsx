"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const { items, updateQuantity, removeItem, getTotalPrice, getTotalItems } = useCartStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const subtotal = getTotalPrice();
  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50 px-4">
        <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 mb-6">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Cart is Empty</h2>
        <p className="text-gray-500 mb-8 max-w-md text-center">
          Looks like you haven't added any products to your cart yet. Discover our premium selection and fill it up!
        </p>
        <Link 
          href="/products" 
          className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full font-bold transition-colors flex items-center gap-2 shadow-lg shadow-primary-500/30"
        >
          Start Shopping <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart ({getTotalItems()} items)</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="w-full lg:w-2/3">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <ul className="divide-y divide-gray-100">
                {items.map((item) => {
                  const price = item.isOffer && item.discountPrice ? item.discountPrice : item.price;
                  
                  return (
                    <li key={item.id} className="p-6 flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                      {/* Image */}
                      <Link href={`/products/${item.id}`} className="relative w-24 h-24 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </Link>
                      
                      {/* Details */}
                      <div className="flex-grow text-center sm:text-left w-full">
                        <Link href={`/products/${item.id}`} className="text-lg font-bold text-gray-900 hover:text-primary-600 transition-colors line-clamp-1 mb-1">
                          {item.name}
                        </Link>
                        <p className="text-sm text-gray-500 mb-4">{item.category}</p>
                        
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
                          {/* Price */}
                          <div className="font-bold text-lg text-gray-900 w-24">
                            ${price.toFixed(2)}
                          </div>
                          
                          {/* Quantity */}
                          <div className="flex items-center border border-gray-200 rounded-full bg-gray-50 px-2 shrink-0">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1.5 text-gray-500 hover:text-primary-600 transition-colors"
                              disabled={item.quantity <= 1}
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-10 text-center font-medium text-gray-900 text-sm">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1.5 text-gray-500 hover:text-primary-600 transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          
                          {/* Subtotal */}
                          <div className="font-bold text-lg text-primary-600 w-24 text-right hidden sm:block">
                            ${(price * item.quantity).toFixed(2)}
                          </div>
                          
                          {/* Remove */}
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6 text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping estimate</span>
                  <span className="font-medium text-gray-900">
                    {shipping === 0 ? <span className="text-green-600 font-bold">Free</span> : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-amber-600">
                    Add ${(50 - subtotal).toFixed(2)} more to your order to get free shipping!
                  </p>
                )}
                <div className="flex justify-between">
                  <span>Tax estimate</span>
                  <span className="font-medium text-gray-900">Calculated at checkout</span>
                </div>
              </div>
              
              <div className="border-t border-gray-100 pt-6 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-primary-600">${total.toFixed(2)}</span>
                </div>
              </div>
              
              <Link
                href="/checkout"
                className="w-full block text-center bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-full font-bold transition-colors shadow-lg shadow-gray-900/20"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
