'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useStore } from '@/context/store-context';
import { cn, formatPrice } from '@/lib/utils';

export function ProductCard({ product, showCollection = true }) {
  const { toggleWishlist, wishlist } = useStore();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <Link href={`/products/${product.id}`} className="group relative flex flex-col">
      <button
        type="button"
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          toggleWishlist(product.id);
        }}
        className="absolute right-3 top-3 z-20 rounded-full bg-white/90 p-2.5 shadow-sm backdrop-blur transition-transform hover:scale-110 dark:bg-stone-900/90"
        aria-label="Toggle wishlist"
      >
        <Heart size={18} className={isWishlisted ? 'fill-red-500 text-red-500' : 'text-stone-500 dark:text-stone-400'} />
      </button>

      <div
        className={cn(
          'relative mb-4 flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl border border-transparent transition-all duration-300 group-hover:border-emerald-300 group-hover:shadow-xl dark:group-hover:border-emerald-600',
          product.collection === 'Heroic Edition' && 'bg-gradient-to-br from-stone-200 to-red-100 dark:from-stone-800 dark:to-red-900/30',
          product.collection === 'Anime Legends' && 'bg-gradient-to-br from-stone-200 to-orange-100 dark:from-stone-800 dark:to-orange-900/30',
          product.collection === 'Core' && 'bg-white dark:bg-stone-800',
        )}
      >
        {showCollection && product.collection !== 'Core' && (
          <div className="absolute left-4 top-4 z-10 rounded-full bg-stone-900/90 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white backdrop-blur dark:bg-white/90 dark:text-stone-900">
            {product.collection}
          </div>
        )}
        <div
          className="relative h-2/3 w-2/3 rounded-xl shadow-md transition-transform duration-500 group-hover:rotate-3 group-hover:scale-110"
          style={{ backgroundColor: product.colors[0].hex }}
        >
          <div
            className="absolute inset-0 opacity-20 mix-blend-overlay"
            style={{
              backgroundImage:
                'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\' fill-rule=\'evenodd\'%3E%3Ccircle cx=\'3\' cy=\'3\' r=\'3\'/%3E%3Ccircle cx=\'13\' cy=\'13\' r=\'3\'/%3E%3C/g%3E%3C/svg%3E")',
              backgroundSize: '8px 8px',
            }}
          />
        </div>
      </div>

      <h3 className="mb-1 text-lg font-bold leading-tight text-stone-900 transition-colors group-hover:text-emerald-600 dark:text-stone-100 dark:group-hover:text-emerald-400">
        {product.name}
      </h3>
      <p className="mb-2 font-bold text-emerald-700 dark:text-emerald-400">{formatPrice(product.price)}</p>
      <div className="mt-auto flex gap-1.5">
        {product.colors.map((color) => (
          <div key={color.name} className="h-4 w-4 rounded-full border border-stone-300 dark:border-stone-600" style={{ backgroundColor: color.hex }} title={color.name} />
        ))}
      </div>
    </Link>
  );
}
