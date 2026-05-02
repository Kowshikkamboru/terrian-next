'use client';

import { useMemo, useState } from 'react';
import { Swords, Zap } from 'lucide-react';
import { COLLECTIONS, getAllProducts } from '@/data/products';
import { ProductCard } from '@/components/shared/product-card';

export function ShopView({ initialCollection = 'All' }) {
  const [activeTab, setActiveTab] = useState(initialCollection);
  const products = useMemo(() => getAllProducts(), []);

  const filteredProducts = activeTab === 'All'
    ? products
    : products.filter((product) => product.collection === activeTab);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-black tracking-tight text-stone-900 dark:text-stone-50 md:text-5xl">The Drops</h1>
      <p className="mt-4 max-w-2xl text-lg font-medium text-stone-600 dark:text-stone-400">
        Every piece is crafted without petroleum-based plastics. Browse by collection and move straight into product-specific customization.
      </p>

      <div className="mb-12 mt-10 flex flex-wrap gap-3 border-b border-stone-200 pb-4 dark:border-stone-800">
        {COLLECTIONS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
              activeTab === tab
                ? 'bg-stone-900 text-white shadow-md dark:bg-emerald-500 dark:text-stone-950'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-stone-900 dark:text-stone-400 dark:hover:bg-stone-800'
            }`}
          >
            {tab === 'Heroic Edition' && <Zap size={16} />}
            {tab === 'Anime Legends' && <Swords size={16} />}
            {tab}
          </button>
        ))}
      </div>

      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
