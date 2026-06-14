import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Truck, ShieldCheck, Leaf, Clock } from "lucide-react";
import ProductCard from "@/components/ui/ProductCard";
import productsData from "@/data/products.json";
import { Product } from "@/store/useCartStore";

const products = productsData as Product[];
const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);

export default function Home() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative bg-primary-50 pt-16 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-primary-400 blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-amber-500 blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <span className="inline-block px-4 py-1 rounded-full bg-primary-100 text-primary-700 font-medium text-sm">
                100% Organic & Fresh
              </span>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight text-gray-900">
                Taste the Quality in Every <span className="text-primary-600">Bite</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-lg">
                Discover our premium selection of handcrafted snacks, pure spices, and organic groceries delivered straight to your door.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/products" className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-full font-medium transition-colors flex items-center gap-2">
                  Shop Now <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/about" className="bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 px-8 py-3 rounded-full font-medium transition-colors">
                  Our Story
                </Link>
              </div>
              
              <div className="flex items-center gap-8 pt-4">
                <div>
                  <h4 className="text-3xl font-bold text-gray-900">10k+</h4>
                  <p className="text-gray-500 text-sm">Happy Customers</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-gray-900">500+</h4>
                  <p className="text-gray-500 text-sm">Premium Products</p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative w-full aspect-square rounded-full overflow-hidden border-8 border-white shadow-2xl">
                <Image 
                  src="https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=800&q=80" 
                  alt="Delicious food assortment"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute top-10 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 animate-[bounce_3s_ease-in-out_infinite]">
                <div className="bg-green-100 p-3 rounded-full text-green-600">
                  <Leaf className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Certified</p>
                  <p className="font-bold text-gray-900">Organic</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full -mt-24 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
          <h2 className="text-2xl font-bold mb-8 text-center">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              { name: "Snacks", icon: "🍿" },
              { name: "Spices", icon: "🌶️" },
              { name: "Sweets", icon: "🍫" },
              { name: "Beverages", icon: "🍵" },
              { name: "Frozen", icon: "🧊" },
              { name: "Organic", icon: "🥬" },
            ].map((cat) => (
              <Link 
                key={cat.name} 
                href={`/products?category=${cat.name}`}
                className="flex flex-col items-center gap-3 p-4 rounded-2xl hover:bg-primary-50 transition-colors group cursor-pointer"
              >
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-3xl group-hover:scale-110 group-hover:bg-primary-100 transition-all">
                  {cat.icon}
                </div>
                <span className="font-medium text-gray-700 group-hover:text-primary-700">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Selling Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-end mb-8">
          <div>
            <span className="text-primary-600 font-medium tracking-wider uppercase text-sm">Our Top Picks</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">Best Selling Products</h2>
          </div>
          <Link href="/products" className="hidden sm:flex text-primary-600 font-medium items-center gap-1 hover:text-primary-700">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-8 text-center sm:hidden">
          <Link href="/products" className="inline-flex text-primary-600 font-medium items-center gap-1 hover:text-primary-700">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary-600 font-medium tracking-wider uppercase text-sm">The Bite & Delight Difference</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">Why Choose Us?</h2>
            <p className="text-gray-600 mt-4">We are committed to providing you with the highest quality products and the best shopping experience.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Truck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Fast & Free Delivery</h3>
              <p className="text-gray-600 text-sm">Free shipping on all orders over $50. Get your products delivered within 24-48 hours.</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">100% Secure Payment</h3>
              <p className="text-gray-600 text-sm">Your payment information is processed securely. We never store your credit card details.</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">24/7 Support</h3>
              <p className="text-gray-600 text-sm">Got a question? Our support team is available around the clock to help you out.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-10">
        <div className="bg-primary-600 rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Get 20% Off Your First Order</h2>
            <p className="text-primary-100 mb-8 text-lg">Join our newsletter and receive exclusive offers, new product alerts, and delicious recipes directly in your inbox.</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-grow px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/50"
                required
              />
              <button 
                type="submit" 
                className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-full font-medium transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
