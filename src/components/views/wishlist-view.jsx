'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { ProductCard } from '@/components/shared/product-card';
import { getAllProducts } from '@/data/products';
import { useStore } from '@/context/store-context';

export function WishlistView() {
  const { wishlist } = useStore();
  const products = getAllProducts().filter((product) => wishlist.includes(product.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center gap-3">
        <Heart className="fill-red-500 text-red-500" size={32} />
        <h1 className="font-display text-4xl font-black tracking-tight text-stone-900 dark:text-stone-50">Your Wishlist</h1>
      </div>

      {products.length === 0 ? (
        <div className="rounded-[2rem] border border-stone-200 bg-stone-100 p-12 text-center dark:border-stone-800 dark:bg-stone-900/60">
          <p className="mb-6 text-lg font-medium text-stone-500 dark:text-stone-400">Your wishlist is currently empty.</p>
          <Link href="/shop" className="inline-flex rounded-xl bg-stone-900 px-8 py-3 font-bold text-white dark:bg-white dark:text-stone-900">
            Explore Drops
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
