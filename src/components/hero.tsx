"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Heart, Home, ShieldCheck, Users } from "lucide-react";
import { categories, site } from "@/lib/site-data";

type HeroProps = {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
};

export function Hero({ activeCategory, onCategoryChange }: HeroProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % site.heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const categoryChip = (isActive: boolean) =>
    isActive
      ? "flex shrink-0 items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors md:text-sm"
      : "flex shrink-0 items-center gap-1.5 rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-700 shadow-sm transition-colors hover:border-leaf/30 hover:bg-forest-light hover:text-forest md:text-sm";

  const renderCategoryMarquee = (className: string) => (
    <div
      className={`${className} max-w-full overflow-x-auto scrollbar-hide`}
      role="tablist"
      aria-label="Product categories"
      style={{ scrollbarWidth: "none" }}
    >
      <div className="flex w-max gap-2.5 py-1 pr-2">
        {categories.map(({ id, label, icon: Icon }) => {
          const isActive = activeCategory === id;
          const isSticky = id === "all";

          return (
            <button
              aria-selected={isActive}
              className={`${categoryChip(isActive)} ${
                isSticky ? "sticky left-0 z-10" : ""
              }`}
              key={id}
              onClick={() => onCategoryChange(id)}
              role="tab"
              type="button"
            >
              <Icon className="h-3.5 w-3.5 md:h-4 md:w-4" />
              <span className="whitespace-nowrap">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <section className="mb-6 md:mb-12 flex flex-col gap-4 lg:flex-row lg:gap-8">
      <div className="flex w-full lg:w-1/2 flex-col justify-center">
        <nav className="mb-2 flex items-center gap-1.5 text-xs md:text-sm text-gray-500">
          <Link className="flex items-center gap-1 transition-colors hover:text-forest" href="/">
            <Home className="h-3 w-3 md:h-3.5 md:w-3.5" />
            Home
          </Link>
          <span>/</span>
          <span className="font-medium text-leaf">Available Pets & Products</span>
        </nav>
        <h1 className="mb-2 text-[20px] xs:text-[22px] sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-forest whitespace-nowrap">
          Available Pets & Products
        </h1>
        <p className="mb-4 md:mb-6 lg:mb-8 max-w-xl text-xs md:text-base text-gray-600">
          Explore our wide range of exotic pets, premium pet food, accessories and supplies.
        </p>

        {/* Desktop Marquee */}
        {renderCategoryMarquee("hidden lg:block")}
      </div>

      <div className="relative flex h-[200px] w-full overflow-hidden rounded-3xl bg-forest-light lg:h-[300px] lg:w-1/2">
        {site.heroImages.map((imgSrc, index) => (
          <Image
            key={imgSrc}
            alt="Hero banner image"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              index === currentImageIndex ? "opacity-100" : "opacity-0"
            }`}
            height={460}
            priority={index === 0}
            src={imgSrc}
            width={540}
          />
        ))}
      </div>

      {/* Mobile Marquee (appears after banner) */}
      {renderCategoryMarquee("block lg:hidden")}
    </section>
  );
}
