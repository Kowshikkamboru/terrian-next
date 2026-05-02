'use client';

import { Layers, Minus, Plus, Rotate3d, Ruler, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { InteractiveViewer } from '@/components/shared/interactive-viewer';
import { useStore } from '@/context/store-context';
import { formatPrice } from '@/lib/utils';

const productTypes = [
  { name: 'T-Shirt', price: 899, cat: 'Tops' },
  { name: 'Tank Top', price: 749, cat: 'Tops' },
  { name: 'Shorts', price: 999, cat: 'Bottoms' },
  { name: 'Joggers', price: 1599, cat: 'Bottoms' },
];

const fabrics = [
  { name: 'Organic Cotton', add: 0 },
  { name: 'Soft Bamboo', add: 200 },
  { name: 'Hemp Blend', add: 300 },
  { name: 'Merino Wool', add: 800 },
];

const colorPalette = [
  { name: 'Pure Black', hex: '#000000' },
  { name: 'Pure White', hex: '#ffffff' },
  { name: 'Onyx Black', hex: '#1a1a1a' },
  { name: 'Forest Green', hex: '#2a4226' },
  { name: 'Raw Earth', hex: '#5a3a1a' },
  { name: 'Desert Sand', hex: '#8a7148' },
  { name: 'Terracotta', hex: '#4a2828' },
  { name: 'Slate Blue', hex: '#1a2832' },
  { name: 'Natural', hex: '#f0ebe0' },
];

export function CustomizerView() {
  const { addToCart } = useStore();
  const [type, setType] = useState(productTypes[0]);
  const [fabric, setFabric] = useState(fabrics[0]);
  const [sleeve, setSleeve] = useState('Half-Sleeve');
  const [neck, setNeck] = useState('Round Neck');
  const [color, setColor] = useState(colorPalette[0].hex);
  const [size, setSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [customMeasures, setCustomMeasures] = useState({ chest: '', length: '', shoulder: '' });

  const unitPrice = type.price + fabric.add + (type.cat === 'Tops' && sleeve === 'Full-Sleeve' ? 150 : 0);
  const displayTotal = unitPrice * quantity;
  const selectedColorName = colorPalette.find((item) => item.hex === color)?.name || color.toUpperCase();

  function handleAddToCart() {
    addToCart({
      title: `Custom ${type.name}`,
      price: unitPrice,
      fabric: fabric.name,
      color: selectedColorName,
      colorHex: color,
      size: size === 'Custom'
        ? `${customMeasures.chest || '?'}-${customMeasures.length || '?'}-${customMeasures.shoulder || '?'} in`
        : size,
      quantity,
      sleeve: type.cat === 'Tops' ? sleeve : null,
      neck: type.cat === 'Tops' ? neck : null,
    });
  }

  return (
    <div className="bg-stone-50 py-12 dark:bg-stone-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 border-b border-stone-200 pb-8 dark:border-stone-800">
          <div className="mb-4 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.24em] text-emerald-600 dark:text-emerald-400">
            <Rotate3d size={16} /> Precision engineered
          </div>
          <h1 className="font-display text-4xl font-black tracking-tight text-stone-900 dark:text-stone-50 md:text-5xl">
            Built <span className="text-emerald-600 dark:text-emerald-400">Exactly</span> For You.
          </h1>
          <p className="mt-4 max-w-2xl text-lg font-medium leading-8 text-stone-600 dark:text-stone-400">
            Configure fit, fabric, sleeve, color, and measurements in a dedicated client-side studio instead of a single giant page component.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <InteractiveViewer color={color} fabric={fabric.name} />
            <div className="flex items-center justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-xl dark:border-stone-800 dark:bg-stone-900">
              <div>
                <div className="mb-1 text-xs font-black uppercase tracking-[0.24em] text-stone-500 dark:text-stone-400">Live Configuration</div>
                <div className="text-sm font-bold text-stone-900 dark:text-stone-100">{type.name} · {fabric.name}</div>
                <div className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
                  {type.cat === 'Tops' ? `${sleeve} · ${neck}` : 'Performance fit'}
                </div>
              </div>
              <div className="text-right">
                <div className="mb-1 text-xs font-black uppercase tracking-[0.24em] text-emerald-600 dark:text-emerald-400">Total Price</div>
                <div className="text-3xl font-black text-stone-900 dark:text-stone-50">{formatPrice(displayTotal)}</div>
              </div>
            </div>
          </div>

          <div className="space-y-10 lg:col-span-7">
            <div className="space-y-4">
              <h3 className="border-b border-stone-200 pb-2 text-xs font-black uppercase tracking-[0.24em] text-stone-400 dark:border-stone-800 dark:text-stone-500">
                <span className="mr-2 text-emerald-600 dark:text-emerald-500">01</span> Product Type
              </h3>
              <div className="flex flex-wrap gap-3">
                {productTypes.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setType(item)}
                    className={`rounded-xl border px-6 py-3 text-sm font-bold transition-all ${type.name === item.name ? 'border-stone-900 bg-stone-900 text-white shadow-md dark:border-emerald-500 dark:bg-emerald-500 dark:text-stone-950' : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-400'}`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            {type.cat === 'Tops' && (
              <div className="space-y-4">
                <h3 className="border-b border-stone-200 pb-2 text-xs font-black uppercase tracking-[0.24em] text-stone-400 dark:border-stone-800 dark:text-stone-500">
                  <span className="mr-2 text-emerald-600 dark:text-emerald-500">02</span> Sleeve Style
                </h3>
                <div className="flex flex-wrap gap-3">
                  {['Sleeveless', 'Half-Sleeve', 'Full-Sleeve'].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSleeve(item)}
                      className={`rounded-xl border px-6 py-3 text-sm font-bold transition-all ${sleeve === item ? 'border-stone-900 bg-stone-900 text-white shadow-md dark:border-emerald-500 dark:bg-emerald-500 dark:text-stone-950' : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-400'}`}
                    >
                      {item} {item === 'Full-Sleeve' && <span className="ml-1 text-xs opacity-70">(+₹150)</span>}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {type.cat === 'Tops' && (
              <div className="space-y-4">
                <h3 className="border-b border-stone-200 pb-2 text-xs font-black uppercase tracking-[0.24em] text-stone-400 dark:border-stone-800 dark:text-stone-500">
                  <span className="mr-2 text-emerald-600 dark:text-emerald-500">03</span> Neck Style
                </h3>
                <div className="flex flex-wrap gap-3">
                  {['Round Neck', 'V-Neck', 'Crew Neck', 'Unstitched (Raw)'].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setNeck(item)}
                      className={`rounded-xl border px-6 py-3 text-sm font-bold transition-all ${neck === item ? 'border-stone-900 bg-stone-900 text-white shadow-md dark:border-emerald-500 dark:bg-emerald-500 dark:text-stone-950' : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-400'}`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-4">
              <h3 className="border-b border-stone-200 pb-2 text-xs font-black uppercase tracking-[0.24em] text-stone-400 dark:border-stone-800 dark:text-stone-500">
                <span className="mr-2 text-emerald-600 dark:text-emerald-500">04</span> Earth Fabric
              </h3>
              <div className="flex flex-wrap gap-3">
                {fabrics.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setFabric(item)}
                    className={`flex flex-col items-start rounded-xl border px-5 py-3 text-sm font-bold transition-all ${fabric.name === item.name ? 'border-emerald-500 bg-emerald-50 text-emerald-800 shadow-sm dark:bg-emerald-900/30 dark:text-emerald-300' : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-400'}`}
                  >
                    <span>{item.name}</span>
                    {item.add > 0 && <span className="mt-1 text-[10px] font-black uppercase tracking-[0.22em] opacity-60">+ ₹{item.add}</span>}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-end justify-between border-b border-stone-200 pb-2 dark:border-stone-800">
                <h3 className="text-xs font-black uppercase tracking-[0.24em] text-stone-400 dark:text-stone-500">
                  <span className="mr-2 text-emerald-600 dark:text-emerald-500">05</span> Master Color
                </h3>
                <span className="rounded-md border border-stone-300 bg-stone-200 px-2 py-1 text-xs font-bold text-stone-900 shadow-sm dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100">
                  {selectedColorName}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {colorPalette.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setColor(item.hex)}
                    className={`h-12 w-12 rounded-full border-2 transition-all ${color === item.hex ? 'scale-110 border-emerald-500 shadow-lg' : 'border-transparent ring-1 ring-stone-200 shadow-sm dark:ring-stone-700'}`}
                    style={{ backgroundColor: item.hex }}
                    title={item.name}
                  />
                ))}
                <div className="relative h-12 w-12 rounded-full" title="Pick custom color">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-full border-2 shadow-sm ring-1 ring-stone-200 transition-all dark:ring-stone-700 ${!colorPalette.find((item) => item.hex === color) ? 'scale-110 border-emerald-500 shadow-lg' : 'border-transparent'}`} style={{ background: !colorPalette.find((item) => item.hex === color) ? color : 'conic-gradient(from 90deg, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)' }}>
                    {colorPalette.find((item) => item.hex === color) ? <span className="text-xl font-black text-white">+</span> : null}
                  </div>
                  <input type="color" value={color} onChange={(event) => setColor(event.target.value)} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-end justify-between border-b border-stone-200 pb-2 dark:border-stone-800">
                <h3 className="text-xs font-black uppercase tracking-[0.24em] text-stone-400 dark:text-stone-500">
                  <span className="mr-2 text-emerald-600 dark:text-emerald-500">06</span> Fit and Sizing
                </h3>
                <button type="button" className="flex items-center gap-1 text-xs font-bold text-emerald-600 hover:underline dark:text-emerald-400">
                  <Ruler size={14} /> Size Chart
                </button>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                {['S', 'M', 'L', 'XL', 'XXL', 'Custom'].map((item) => (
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
                <div className="animate-fade-up mt-6 rounded-2xl border border-stone-200 bg-stone-100 p-6 dark:border-stone-800 dark:bg-stone-900">
                  <p className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-[0.24em] text-emerald-600 dark:text-emerald-400">
                    <Layers size={16} /> Tailored Measurements
                  </p>
                  <div className="grid gap-6 md:grid-cols-3">
                    {[
                      ['chest', 'Chest (Inches)', 'e.g. 42'],
                      ['length', 'Length (Inches)', 'e.g. 28'],
                      ['shoulder', 'Shoulder (Inches)', 'e.g. 18'],
                    ].map(([key, label, placeholder]) => (
                      <div key={key}>
                        <label className="mb-2 block text-xs font-bold uppercase text-stone-500 dark:text-stone-400">{label}</label>
                        <input
                          type="number"
                          value={customMeasures[key]}
                          onChange={(event) => setCustomMeasures((current) => ({ ...current, [key]: event.target.value }))}
                          placeholder={placeholder}
                          className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 font-bold text-stone-900 outline-none focus:ring-2 focus:ring-emerald-500 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-50"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <h3 className="border-b border-stone-200 pb-2 text-xs font-black uppercase tracking-[0.24em] text-stone-400 dark:border-stone-800 dark:text-stone-500">
                <span className="mr-2 text-emerald-600 dark:text-emerald-500">07</span> Quantity
              </h3>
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

            <hr className="border-stone-200 dark:border-stone-800" />

            <button type="button" onClick={handleAddToCart} className="flex w-full items-center justify-center gap-3 rounded-2xl bg-emerald-600 py-5 text-lg font-black tracking-wide text-white shadow-xl shadow-emerald-600/20 transition hover:-translate-y-1 hover:bg-emerald-500 dark:bg-emerald-500 dark:text-stone-950 dark:hover:bg-emerald-400">
              Add Bespoke to Bag <ShoppingCart size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
