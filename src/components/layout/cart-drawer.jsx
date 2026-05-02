'use client';

import { Minus, Plus, ShieldCheck, ShoppingCart, Trash2, X } from 'lucide-react';
import { useStore } from '@/context/store-context';
import { formatPrice } from '@/lib/utils';

export function CartDrawer({ isOpen, onClose }) {
  const { cart, cartTotal, removeFromCart, updateQuantity } = useStore();

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      <div className="absolute inset-0 bg-stone-950/50 backdrop-blur-sm" onClick={onClose} />
      <aside className="animate-slide-right absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl dark:bg-stone-950">
        <div className="flex items-center justify-between border-b border-stone-200 bg-stone-50 px-6 py-6 dark:border-stone-800 dark:bg-stone-900">
          <h2 className="text-2xl font-black text-stone-900 dark:text-stone-50">Your Bag</h2>
          <button type="button" onClick={onClose} className="rounded-full border border-stone-200 bg-white p-2 text-stone-500 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300">
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center text-stone-500 dark:text-stone-400">
              <ShoppingCart size={52} className="opacity-20" />
              <p className="text-lg font-bold">Your bag is empty.</p>
              <button type="button" onClick={onClose} className="font-bold text-emerald-600 dark:text-emerald-400">
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="relative flex gap-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-900">
                <div className="flex h-24 w-20 items-center justify-center rounded-xl shadow-inner" style={{ backgroundColor: item.colorHex }}>
                  <div className="h-10 w-10 rounded-lg bg-white/20 mix-blend-overlay" />
                </div>
                <div className="flex-1">
                  <h3 className="pr-8 font-bold text-stone-900 dark:text-stone-100">{item.title}</h3>
                  <p className="mt-1 text-sm font-medium text-stone-500 dark:text-stone-400">
                    {item.color} • Size {item.size}
                  </p>
                  <p className="text-xs font-bold uppercase tracking-wide text-stone-400 dark:text-stone-500">{item.fabric}</p>
                  <div className="mt-3 flex items-end justify-between">
                    <span className="font-black text-emerald-700 dark:text-emerald-400">{formatPrice(item.price * item.quantity)}</span>
                    <div className="flex items-center gap-3 rounded-lg border border-stone-200 bg-white px-2 py-1 dark:border-stone-700 dark:bg-stone-800">
                      <button type="button" onClick={() => updateQuantity(item.id, -1)} className="text-stone-400 transition-colors hover:text-stone-900 dark:hover:text-stone-100">
                        <Minus size={14} />
                      </button>
                      <span className="w-4 text-center text-xs font-bold">{item.quantity}</span>
                      <button type="button" onClick={() => updateQuantity(item.id, 1)} className="text-stone-400 transition-colors hover:text-stone-900 dark:hover:text-stone-100">
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
                <button type="button" onClick={() => removeFromCart(item.id)} className="absolute right-4 top-4 text-stone-300 transition-colors hover:text-red-500 dark:text-stone-600 dark:hover:text-red-400">
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-stone-200 bg-stone-50 p-6 dark:border-stone-800 dark:bg-stone-900">
            <div className="mb-2 flex items-center justify-between text-sm font-bold text-stone-600 dark:text-stone-400">
              <span>Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <div className="mb-6 flex items-center justify-between text-sm font-bold text-stone-600 dark:text-stone-400">
              <span>Shipping</span>
              <span className="text-emerald-600 dark:text-emerald-400">Free eco delivery</span>
            </div>
            <div className="mb-6 flex items-center justify-between border-t border-stone-200 pt-4 text-xl font-black text-stone-900 dark:border-stone-700 dark:text-stone-50">
              <span>Total</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <button type="button" className="flex w-full items-center justify-center gap-2 rounded-xl bg-stone-900 py-4 text-lg font-black text-white transition hover:bg-stone-800 dark:bg-emerald-500 dark:text-stone-950 dark:hover:bg-emerald-400">
              Secure Checkout <ShieldCheck size={20} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
