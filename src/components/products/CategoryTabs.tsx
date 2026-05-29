import React from 'react';
import { motion } from 'framer-motion';
import { Category, categories } from '../../data/products';
interface CategoryTabsProps {
  activeCategory: Category | 'All';
  onSelect: (category: Category | 'All') => void;
}
export function CategoryTabs({ activeCategory, onSelect }: CategoryTabsProps) {
  const tabs = ['All', ...categories.map((c) => c.name)];
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
      {tabs.map((tab) => {
        const isActive = activeCategory === tab;
        return (
          <button
            key={tab}
            onClick={() => onSelect(tab as Category | 'All')}
            className={`relative px-6 py-2.5 rounded-full font-accent text-sm font-medium transition-colors ${isActive ? 'text-white' : 'text-charcoal/70 hover:text-primary bg-surface border border-borderCream'}`}>
            
            {isActive &&
            <motion.div
              layoutId="activeCategory"
              className="absolute inset-0 bg-primary rounded-full shadow-md"
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 30
              }} />

            }
            <span className="relative z-10">{tab}</span>
          </button>);

      })}
    </div>);

}