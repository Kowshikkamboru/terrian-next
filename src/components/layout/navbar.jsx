'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, Leaf, Menu, Moon, ShoppingCart, Sun, User, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useStore } from '@/context/store-context';

const links = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop Drops' },
  { href: '/custom', label: 'Custom Studio' },
  { href: '/story', label: 'Our Story' },
];

function EcoBadgeStrip() {
  return (
    <div className="overflow-hidden bg-emerald-900 py-2 text-emerald-50">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-6 px-4 text-[11px] font-bold uppercase tracking-[0.22em] md:text-xs">
        <span>GOTS Certified Organic</span>
        <span className="hidden md:inline">Zero Petroleum Plastics</span>
        <span>Fair Trade Promise</span>
      </div>
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { cartCount, isDarkMode, setIsCartOpen, toggleTheme, wishlist } = useStore();

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-stone-50/80 backdrop-blur-xl transition-colors dark:border-stone-800/80 dark:bg-stone-950/80">
      <EcoBadgeStrip />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2">
          <Leaf className="h-8 w-8 text-emerald-600 transition-transform group-hover:scale-110 dark:text-emerald-500" />
          <span className="hidden font-display text-xl font-black tracking-tight text-stone-900 dark:text-stone-50 sm:block">
            ECO-FIT<span className="text-emerald-600 dark:text-emerald-500">DAILY</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm font-extrabold tracking-wide transition-colors',
                  active
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-stone-600 hover:text-emerald-600 dark:text-stone-400 dark:hover:text-emerald-400',
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full p-2 text-stone-600 transition-colors hover:text-emerald-600 dark:text-stone-400 dark:hover:text-emerald-400"
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <Link href="/wishlist" className="relative rounded-full p-2 text-stone-600 transition-colors hover:text-red-500 dark:text-stone-400">
            <Heart size={20} className={wishlist.length > 0 ? 'fill-red-500 text-red-500' : ''} />
            {wishlist.length > 0 && (
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-black text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link href="/account" className="rounded-full p-2 text-stone-600 transition-colors hover:text-emerald-600 dark:text-stone-400 dark:hover:text-emerald-400">
            <User size={20} />
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative rounded-full p-2 text-stone-600 transition-colors hover:text-emerald-600 dark:text-stone-400 dark:hover:text-emerald-400"
            aria-label="Open cart"
          >
            <ShoppingCart size={21} />
            {cartCount > 0 && (
              <span className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-[10px] font-black text-white">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen((current) => !current)}
            className="rounded-full p-2 text-stone-600 dark:text-stone-400 md:hidden"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-stone-200 bg-stone-50 px-4 py-4 shadow-2xl dark:border-stone-800 dark:bg-stone-950 md:hidden">
          <div className="space-y-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block rounded-xl border border-stone-200 px-4 py-3 text-sm font-bold text-stone-800 transition-colors hover:border-emerald-500 hover:text-emerald-600 dark:border-stone-800 dark:text-stone-200"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/account"
              onClick={() => setIsOpen(false)}
              className="block rounded-xl border border-stone-200 px-4 py-3 text-sm font-bold text-stone-800 dark:border-stone-800 dark:text-stone-200"
            >
              My Account
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
