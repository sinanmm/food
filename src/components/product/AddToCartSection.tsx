"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { useCartStore, Product } from "@/store/useCartStore";

interface AddToCartSectionProps {
  product: Product;
}

export default function AddToCartSection({ product }: AddToCartSectionProps) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  const handleAddToCart = () => {
    addItem(product, quantity);
    // Optionally show a toast notification here
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 mt-8">
      <div className="flex items-center border border-gray-200 rounded-full bg-white px-2">
        <button
          onClick={decreaseQuantity}
          className="p-2 text-gray-500 hover:text-primary-600 transition-colors"
          disabled={quantity <= 1}
        >
          <Minus className="w-5 h-5" />
        </button>
        <span className="w-12 text-center font-medium text-gray-900">{quantity}</span>
        <button
          onClick={increaseQuantity}
          className="p-2 text-gray-500 hover:text-primary-600 transition-colors"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>
      
      <button
        onClick={handleAddToCart}
        className="flex-grow bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full font-bold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary-500/30"
      >
        <ShoppingCart className="w-5 h-5" />
        Add to Cart
      </button>
    </div>
  );
}
