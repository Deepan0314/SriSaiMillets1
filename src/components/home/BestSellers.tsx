import React from 'react';
import { products } from '../../data/products';
import { ProductCard } from '../products/ProductCard';
import { SectionEyebrow } from '../shared/SectionEyebrow';
import { MagneticButton } from '../shared/MagneticButton';
import { Link } from 'react-router-dom';
export function BestSellers() {
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <SectionEyebrow text="Bestsellers" />
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-6">
            Slurped, Snacked & Loved
          </h2>
          <p className="text-charcoal/70 max-w-2xl font-sans text-lg">
            The ragi noodles, sweets, and snacks our community keeps coming back
            for — wholesome bites that make healthy eating effortlessly
            delicious.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {bestSellers.map((product, index) =>
            <ProductCard key={product.id} product={product} index={index} />
          )}
        </div>

        <div className="mt-16 flex justify-center">
          <MagneticButton variant="ghost"><Link to="/products"> View All Products</Link></MagneticButton>
        </div>
      </div>
    </section>);

}