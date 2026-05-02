import Link from 'next/link';
import { Leaf } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-stone-800 bg-stone-950 py-16 text-stone-400">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <Link href="/" className="mb-4 flex items-center gap-2 text-stone-50">
            <Leaf className="h-6 w-6 text-emerald-500" />
            <span className="font-display text-xl font-black tracking-tight">ECO-FIT<span className="text-emerald-500">DAILY</span></span>
          </Link>
          <p className="max-w-md text-sm font-medium leading-7 text-stone-400">
            Comfort meets conscience. Eco-Fit Daily blends organic performance fabrics with streetwear energy, custom fits, and transparent pricing.
          </p>
        </div>

        <div>
          <h3 className="mb-5 text-xs font-black uppercase tracking-[0.24em] text-stone-200">Explore</h3>
          <div className="space-y-3 text-sm font-bold">
            <Link href="/shop" className="block transition-colors hover:text-emerald-400">All Drops</Link>
            <Link href="/custom" className="block transition-colors hover:text-emerald-400">Custom Studio</Link>
            <Link href="/story" className="block transition-colors hover:text-emerald-400">The Plastic War</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-xs font-black uppercase tracking-[0.24em] text-stone-200">Join the Movement</h3>
          <div className="space-y-3 rounded-3xl border border-stone-800 bg-stone-900/70 p-5">
            <p className="text-sm font-medium text-stone-400">Get early access to new drops, limited collabs, and custom fit releases.</p>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-xl border border-stone-700 bg-stone-950 px-4 py-3 text-sm font-medium text-white outline-none transition focus:border-emerald-500"
            />
            <button type="button" className="w-full rounded-xl bg-emerald-600 px-4 py-3 text-sm font-black text-white transition hover:bg-emerald-500">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-stone-800 px-4 pt-8 text-xs font-bold text-stone-500 sm:px-6 lg:flex-row lg:px-8">
        <p>© 2026 Eco-Fit Daily. All rights reserved.</p>
        <div className="flex gap-4">
          <button type="button" className="transition-colors hover:text-stone-300">Privacy Policy</button>
          <button type="button" className="transition-colors hover:text-stone-300">Terms of Service</button>
        </div>
      </div>
    </footer>
  );
}
