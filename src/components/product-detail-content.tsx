"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Home,
  Phone,
  ShoppingCart,
  Star,
  Shield,
  Heart,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { productWhatsappHref, type Product } from "@/lib/site-data";
import { ProductCard } from "@/components/product-card";

type ProductDetailContentProps = {
  product: Product;
  relatedProducts: Product[];
};

export function ProductDetailContent({ product, relatedProducts }: ProductDetailContentProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images =
    product.galleryImages && product.galleryImages.length > 0
      ? product.galleryImages
      : [product.image];

  const prevImage = () => setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const nextImage = () => setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  return (
    <>
      {/* Breadcrumb */}
      <nav className="mb-4 md:mb-6 flex items-center gap-1.5 text-xs md:text-sm text-gray-500">
        <Link className="flex items-center gap-1 transition-colors hover:text-forest" href="/">
          <Home className="h-3 w-3 md:h-3.5 md:w-3.5" />
          Home
        </Link>
        <span>/</span>
        <Link className="transition-colors hover:text-forest capitalize" href="/#products">
          {product.category.replace("-", " ")}
        </Link>
        <span>/</span>
        <span className="font-medium text-gray-900 truncate">{product.name}</span>
      </nav>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-12">
        {/* Gallery */}
        <div className="space-y-3 md:space-y-4">
          <div
            className={`relative aspect-[4/3] md:aspect-square overflow-hidden rounded-2xl md:rounded-3xl ${
              product.imageTone ?? "bg-gray-50"
            } ${product.imageFit === "contain" ? "p-6 md:p-8" : ""}`}
          >
            <Image
              src={images[currentImageIndex]}
              alt={product.name}
              fill
              priority
              className={`transition-opacity duration-300 ${
                product.imageFit === "contain"
                  ? "object-contain mix-blend-multiply"
                  : "object-cover"
              }`}
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            {images.length > 1 && (
              <>
                <button
                  className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow-sm backdrop-blur-sm hover:bg-white"
                  onClick={prevImage}
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow-sm backdrop-blur-sm hover:bg-white"
                  onClick={nextImage}
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-2 md:gap-3 overflow-x-auto">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`relative h-14 w-14 md:h-20 md:w-20 shrink-0 overflow-hidden rounded-lg md:rounded-xl border-2 transition-all ${
                    idx === currentImageIndex
                      ? "border-leaf ring-2 ring-leaf/20"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold text-gray-900 md:text-4xl">{product.name}</h1>

          <p className="mt-2 text-2xl font-bold text-leaf md:mt-3 md:text-3xl">
            ₹{product.price.toLocaleString("en-IN")}
          </p>

          {/* Tags */}
          <div className="mt-3 flex flex-wrap gap-1.5 md:mt-4 md:gap-2">
            {product.brand && (
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                Brand: {product.brand}
              </span>
            )}
            {product.age && (
              <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
                Age: {product.age}
              </span>
            )}
            {product.dietaryRequirements && (
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                {product.dietaryRequirements}
              </span>
            )}
            <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700 capitalize">
              {product.category.replace("-", " ")}
            </span>
          </div>

          {/* About */}
          <div className="mt-4 border-t border-gray-100 pt-4 md:mt-6 md:pt-6">
            <div className="flex items-center gap-2 mb-2 md:mb-3">
              <Heart className="h-4 w-4 md:h-5 md:w-5 text-leaf" />
              <h2 className="text-base font-bold text-gray-900 md:text-lg">About</h2>
            </div>
            <p className="text-xs leading-relaxed text-gray-600 md:text-sm">{product.about}</p>
          </div>

          {/* Action Buttons */}
          <div className="mt-5 flex flex-row gap-2 md:mt-8 md:gap-3">
            <a
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-leaf px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-leaf-hover md:px-6 md:py-3.5 md:text-sm md:gap-2"
              href={productWhatsappHref(product.name)}
              target="_blank"
              rel="noreferrer"
            >
              <ShoppingCart className="h-4 w-4" />
              Buy Now via WhatsApp
            </a>
            <a
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-leaf px-4 py-2.5 text-xs font-semibold text-leaf transition-colors hover:bg-leaf hover:text-white md:px-6 md:py-3.5 md:text-sm md:gap-2"
              href={`tel:+919942919000`}
            >
              <Phone className="h-4 w-4" />
              Call to Enquire
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-4 flex items-center gap-4 text-[11px] text-gray-500 md:mt-6 md:gap-6 md:text-xs">
            <span className="flex items-center gap-1.5">
              <Shield className="h-4 w-4 text-green-500" />
              Health Guaranteed
            </span>
            <span className="flex items-center gap-1.5">
              <Star className="h-4 w-4 text-yellow-500" />
              Trusted Since 2015
            </span>
          </div>
        </div>
      </div>

      {/* Key Features & Conditions */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:mt-12 md:grid-cols-2 md:gap-6">
        {/* Key Features */}
        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm md:p-6">
          <div className="flex items-center gap-2 mb-3 md:mb-4">
            <CheckCircle2 className="h-4 w-4 md:h-5 md:w-5 text-leaf" />
            <h2 className="text-base font-bold text-gray-900 md:text-lg">Key Features</h2>
          </div>
          <ul className="space-y-2 md:space-y-3">
            {product.keyFeatures.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-gray-600 md:gap-3 md:text-sm">
                <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-leaf" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Conditions / Care */}
        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm md:p-6">
          <div className="flex items-center gap-2 mb-3 md:mb-4">
            <AlertTriangle className="h-4 w-4 md:h-5 md:w-5 text-amber-500" />
            <h2 className="text-base font-bold text-gray-900 md:text-lg">Care & Conditions</h2>
          </div>
          <ul className="space-y-2 md:space-y-3">
            {product.conditions.map((condition, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-gray-600 md:gap-3 md:text-sm">
                <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-amber-400" />
                {condition}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-12 md:mt-20 border-t border-gray-100 pt-10 md:pt-16">
          <div className="mb-6 md:mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-2">
            <div>
              <span className="bg-leaf/10 text-leaf border border-leaf/20 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
                Recommended
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 md:text-3xl">Customers Also Viewed</h2>
            </div>
            <p className="text-xs md:text-sm text-gray-500 font-medium">Selected premium collections tailored to your preference</p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
