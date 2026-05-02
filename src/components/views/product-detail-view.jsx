'use client';

import Link from 'next/link';
import { ArrowLeft, Heart, Leaf, Minus, Plus, Rotate3d, Ruler, ShieldCheck, ShoppingCart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { InteractiveViewer } from '@/components/shared/interactive-viewer';
import { useStore } from '@/context/store-context';
import { formatPrice } from '@/lib/utils';

export function ProductDetailView({ product }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [sleeve, setSleeve] = useState('Half-Sleeve');
  const [neck, setNeck] = useState('Crew Neck');
  const [size, setSize] = useState('M');
  const [customSize, setCustomSize] = useState('');
  const [fabric, setFabric] = useState(product.baseFabric);
  const [color, setColor] = useState(product.colors[0].hex);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setFabric(product.baseFabric);
    setColor(product.colors[0].hex);
    setQuantity(1);
  }, [product]);

  const isWishlisted = wishlist.includes(product.id);
  const totalPrice = product.price * quantity;

  function handleAddToCart() {
    const colorName = product.colors.find((item) => item.hex === color)?.name || 'Custom';

    addToCart({
      productId: product.id,
      title: product.name,
      price: product.price,
      sleeve: product.category === 'Tops' ? sleeve : null,
      neck: product.category === 'Tops' ? neck : null,
      fabric,
      color: colorName,
      colorHex: color,
      size: size === 'Custom' ? customSize || 'Custom' : size,
      quantity,
    });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <Link href="/shop" className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-stone-500 transition-colors hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100">
        <ArrowLeft size={16} /> Back to collection
      </Link>

      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <InteractiveViewer color={color} fabric={fabric} />
          <p className="flex items-center justify-center gap-2 text-center text-sm text-stone-500 dark:text-stone-400">
            <Rotate3d size={16} /> Hover and move your cursor to rotate the garment.
          </p>
        </div>

        <div className="space-y-8">
          <div className="relative">
            {product.collection !== 'Core' && (
              <span className="mb-3 inline-block rounded-full bg-stone-900 px-3 py-1 text-xs font-black uppercase tracking-[0.24em] text-white dark:bg-emerald-500 dark:text-stone-950">
                {product.collection}
              </span>
            )}
            <h1 className="pr-14 font-display text-4xl font-black tracking-tight text-stone-900 dark:text-stone-50 md:text-5xl">{product.name}</h1>
            <button type="button" onClick={() => toggleWishlist(product.id)} className="absolute right-0 top-0 rounded-full bg-stone-100 p-3 transition-transform hover:scale-110 dark:bg-stone-800">
              <Heart size={24} className={isWishlisted ? 'fill-red-500 text-red-500' : 'text-stone-500 dark:text-stone-400'} />
            </button>
            <p className="mt-2 text-3xl font-bold text-emerald-700 dark:text-emerald-400">{formatPrice(product.price)}</p>
            <p className="mt-4 text-lg font-medium leading-8 text-stone-600 dark:text-stone-300">{product.description}</p>
          </div>

          <hr className="border-stone-200 dark:border-stone-800" />

          <div className="space-y-8">
            <div>
              <div className="mb-3 flex items-end justify-between">
                <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-stone-900 dark:text-stone-200">Color Way</h3>
                <span className="rounded-md bg-stone-100 px-2 py-1 text-xs font-bold text-stone-500 dark:bg-stone-800 dark:text-stone-400">
                  {product.colors.find((item) => item.hex === color)?.name}
                </span>
              </div>
              <div className="flex flex-wrap gap-4">
                {product.colors.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setColor(item.hex)}
                    className={`h-12 w-12 rounded-full border-2 transition-all ${color === item.hex ? 'scale-110 border-emerald-500 shadow-lg' : 'border-transparent ring-1 ring-stone-200 shadow-sm dark:ring-stone-700'}`}
                    style={{ backgroundColor: item.hex }}
                    aria-label={`Select ${item.name}`}
                  />
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-stone-900 dark:text-stone-200">Eco-Fabric</h3>
              <div className="grid grid-cols-2 gap-3">
                {[product.baseFabric, 'Recycled Hemp Blend'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFabric(item)}
                    className={`rounded-xl border px-4 py-4 text-sm font-bold transition-all ${fabric === item ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300' : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-400'}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {product.category === 'Tops' && (
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-stone-900 dark:text-stone-200">Sleeve</h3>
                  <select value={sleeve} onChange={(event) => setSleeve(event.target.value)} className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 font-bold text-stone-800 outline-none focus:ring-2 focus:ring-emerald-500 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200">
                    <option>Sleeveless</option>
                    <option>Half-Sleeve</option>
                    <option>Full-Sleeve</option>
                  </select>
                </div>
                <div>
                  <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-stone-900 dark:text-stone-200">Neck</h3>
                  <select value={neck} onChange={(event) => setNeck(event.target.value)} className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 font-bold text-stone-800 outline-none focus:ring-2 focus:ring-emerald-500 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200">
                    <option>Crew Neck</option>
                    <option>Round Neck</option>
                    <option>V-Neck</option>
                    <option>Raw Edge</option>
                  </select>
                </div>
              </div>
            )}

            <div>
              <div className="mb-3 flex items-end justify-between">
                <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-stone-900 dark:text-stone-200">Size</h3>
                <button type="button" className="flex items-center gap-1 text-xs font-bold text-emerald-600 hover:underline dark:text-emerald-400">
                  <Ruler size={14} /> Size Calculator
                </button>
              </div>
              <div className="flex flex-wrap gap-3">
                {['S', 'M', 'L', 'XL', 'Custom'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSize(item)}
                    className={`flex h-12 w-14 items-center justify-center rounded-xl border text-sm font-black transition-all ${size === item ? 'border-stone-900 bg-stone-900 text-white shadow-md dark:border-emerald-500 dark:bg-emerald-500 dark:text-stone-950' : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-400'}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
              {size === 'Custom' && (
                <div className="mt-4 rounded-xl border border-stone-200 bg-stone-100 p-4 dark:border-stone-700 dark:bg-stone-800">
                  <p className="mb-2 text-sm font-bold text-stone-600 dark:text-stone-400">Enter exact measurements.</p>
                  <input
                    type="text"
                    placeholder="e.g. Chest 42, Length 28"
                    value={customSize}
                    onChange={(event) => setCustomSize(event.target.value)}
                    className="w-full border-b-2 border-stone-300 bg-transparent py-2 font-bold text-stone-900 outline-none transition-colors focus:border-emerald-500 dark:border-stone-600 dark:text-stone-50"
                  />
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div className="flex items-end justify-between border-b border-stone-200 pb-2 dark:border-stone-800">
                <h3 className="text-xs font-black uppercase tracking-[0.24em] text-stone-400 dark:text-stone-500">Quantity</h3>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Total: {formatPrice(totalPrice)}</span>
              </div>
              <div className="flex items-center gap-4 pt-2">
                <div className="flex items-center overflow-hidden rounded-xl border border-stone-200 bg-stone-100 shadow-sm dark:border-stone-700 dark:bg-stone-900">
                  <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 text-stone-500 transition-colors hover:bg-stone-200 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100">
                    <Minus size={18} />
                  </button>
                  <div className="w-12 text-center text-lg font-black text-stone-900 dark:text-stone-50">{quantity}</div>
                  <button type="button" onClick={() => setQuantity(quantity + 1)} className="p-3 text-stone-500 transition-colors hover:bg-stone-200 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100">
                    <Plus size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <hr className="border-stone-200 dark:border-stone-800" />

          <button type="button" onClick={handleAddToCart} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-5 text-lg font-black tracking-wide text-white shadow-lg shadow-emerald-600/20 transition hover:-translate-y-1 hover:bg-emerald-500 dark:bg-emerald-500 dark:text-stone-950 dark:hover:bg-emerald-400">
            Add to Bag <ShoppingCart size={20} />
          </button>

          <div className="mt-6 flex items-center justify-center gap-8 text-stone-500 dark:text-stone-400">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em]"><ShieldCheck size={16} /> Secure Pay</div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em]"><Leaf size={16} /> Carbon Neutral Delivery</div>
          </div>
        </div>
      </div>
    </div>
  );
}
