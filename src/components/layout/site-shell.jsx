'use client';

import { CheckCircle2, Heart } from 'lucide-react';
import { useStore } from '@/context/store-context';
import { CartDrawer } from '@/components/layout/cart-drawer';
import { Footer } from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar';

export function SiteShell({ children }) {
  const { isCartOpen, setIsCartOpen, toast } = useStore();

  return (
    <div className="min-h-screen overflow-x-hidden text-stone-900 transition-colors duration-300 dark:text-stone-50">
      <Navbar />
      <main className="min-h-[72vh]">{children}</main>
      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {toast && (
        <div className="fixed bottom-6 right-6 z-[70] animate-fade-up rounded-2xl border border-stone-800 bg-stone-950 px-5 py-4 text-sm font-bold text-white shadow-2xl dark:border-stone-200 dark:bg-white dark:text-stone-950">
          <div className="flex items-center gap-3">
            {toast.toLowerCase().includes('wishlist') ? (
              <Heart className="h-5 w-5 fill-red-500 text-red-500" />
            ) : (
              <CheckCircle2 className="h-5 w-5 text-emerald-400 dark:text-emerald-600" />
            )}
            <span>{toast}</span>
          </div>
        </div>
      )}
    </div>
  );
}
