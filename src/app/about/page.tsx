import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, ShieldCheck, Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative bg-primary-900 text-white pt-24 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1920&q=80"
            alt="Fresh ingredients background"
            fill
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-900 to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Story</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto leading-relaxed">
            From humble beginnings to your dinner table. We believe that everyone deserves access to high-quality, delicious, and nutritious food.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80"
              alt="Cooking with passion"
              fill
              className="object-cover"
            />
          </div>
          
          <div className="space-y-6">
            <span className="text-primary-600 font-bold tracking-wider uppercase text-sm">The Beginning</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Born out of a passion for real food</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Bite & Delight started in 2015 when our founder couldn't find truly authentic, preservative-free snacks in local stores. What began as a small home kitchen operation has now grown into a beloved brand.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our mission is simple: to connect people with food that not only tastes incredible but is made with integrity, transparent sourcing, and love.
            </p>
          </div>
        </div>
      </section>

      {/* Quality Promise */}
      <section className="bg-amber-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
          <span className="text-primary-600 font-bold tracking-wider uppercase text-sm mb-2 block">Our Values</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16">The Bite & Delight Promise</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-green-500 mb-6 shadow-sm">
                <Leaf className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">100% Natural</h3>
              <p className="text-gray-600 leading-relaxed text-center">
                We never use artificial colors, flavors, or preservatives. Mother Nature provides everything we need to make our products delicious.
              </p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-blue-500 mb-6 shadow-sm">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Rigorous Standards</h3>
              <p className="text-gray-600 leading-relaxed text-center">
                Every ingredient is tested for quality and safety. We maintain the highest hygiene standards in our state-of-the-art facilities.
              </p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-red-500 mb-6 shadow-sm">
                <Heart className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Made with Love</h3>
              <p className="text-gray-600 leading-relaxed text-center">
                We believe that food made with care simply tastes better. Our team puts passion and dedication into every single batch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to taste the difference?</h2>
        <p className="text-xl text-gray-600 mb-8">
          Explore our collection of premium snacks, spices, and more.
        </p>
        <Link 
          href="/products" 
          className="inline-flex bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full font-bold transition-colors items-center gap-2 shadow-lg shadow-primary-500/30"
        >
          Shop Our Collection <ArrowRight className="w-5 h-5" />
        </Link>
      </section>
    </div>
  );
}
