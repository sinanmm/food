import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Star, ArrowLeft, ShieldCheck, Truck, RefreshCw } from "lucide-react";
import productsData from "@/data/products.json";
import { Product } from "@/store/useCartStore";
import AddToCartSection from "@/components/product/AddToCartSection";
import ProductCard from "@/components/ui/ProductCard";

const products = productsData as Product[];

export default async function ProductDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  // Find related products (same category, excluding current product)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb / Back Link */}
        <Link href="/products" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary-600 transition-colors mb-8 font-medium">
          <ArrowLeft className="w-4 h-4" /> Back to Products
        </Link>

        {/* Product Details Section */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            
            {/* Product Image */}
            <div className="relative aspect-square md:aspect-auto md:h-full bg-gray-100 p-8 flex items-center justify-center min-h-[400px]">
              <div className="relative w-full h-full max-w-md max-h-md rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {product.isOffer && (
                <div className="absolute top-6 left-6 bg-red-500 text-white font-bold px-4 py-1.5 rounded-full shadow-lg">
                  SALE
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <span className="text-primary-600 font-medium tracking-wider uppercase text-sm mb-2">
                {product.category}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1 bg-amber-50 px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                  <span className="text-sm font-bold text-amber-700">{product.rating}</span>
                </div>
                <span className="text-sm text-gray-500">{product.reviews} Customer Reviews</span>
              </div>
              
              <div className="mb-8">
                {product.isOffer && product.discountPrice ? (
                  <div className="flex items-end gap-3">
                    <span className="text-4xl font-bold text-primary-600">${product.discountPrice.toFixed(2)}</span>
                    <span className="text-xl text-gray-400 line-through mb-1">${product.price.toFixed(2)}</span>
                  </div>
                ) : (
                  <span className="text-4xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
                )}
              </div>
              
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                {product.description}
              </p>

              {/* Add to Cart Section (Client Component) */}
              <AddToCartSection product={product} />
              
              {/* Features List */}
              <div className="mt-10 pt-8 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 text-gray-600">
                  <ShieldCheck className="w-5 h-5 text-green-500" />
                  <span className="text-sm font-medium">Premium Quality Guarantee</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Truck className="w-5 h-5 text-blue-500" />
                  <span className="text-sm font-medium">Fast & Safe Delivery</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <RefreshCw className="w-5 h-5 text-primary-500" />
                  <span className="text-sm font-medium">100% Fresh Ingredients</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info Tabs (Ingredients & Nutrition) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              Ingredients
            </h3>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              {product.ingredients.map((ingredient, idx) => (
                <li key={idx}>{ingredient}</li>
              ))}
            </ul>
          </div>
          
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Nutrition Facts</h3>
            <div className="space-y-4">
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-600">Calories</span>
                <span className="font-bold text-gray-900">{product.nutrition.calories}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-600">Total Fat</span>
                <span className="font-bold text-gray-900">{product.nutrition.fat}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-600">Protein</span>
                <span className="font-bold text-gray-900">{product.nutrition.protein}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-600">Total Carbohydrates</span>
                <span className="font-bold text-gray-900">{product.nutrition.carbs}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
