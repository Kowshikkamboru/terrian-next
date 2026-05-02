import Link from 'next/link';
import { Activity, ArrowRight, BadgeAlert, CheckCircle2, IndianRupee, Layers, Leaf, Recycle, Search, ShieldCheck, ShieldX, Swords, Wind, Zap } from 'lucide-react';
import { getCollectionHighlights, getFeaturedProducts } from '@/data/products';
import { ProductCard } from '@/components/shared/product-card';

export function HomeView() {
  const featuredProducts = getFeaturedProducts();
  const collectionHighlights = getCollectionHighlights();

  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden bg-stone-950 text-white">
        <div className="absolute inset-0 bg-radial-mesh opacity-90" />
        <div className="absolute -right-24 top-12 h-80 w-80 rounded-full bg-emerald-500/20 blur-[110px]" />
        <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-orange-500/20 blur-[100px]" />
        <div className="relative mx-auto grid min-h-[88vh] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="animate-fade-up text-center lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-black uppercase tracking-[0.26em] text-stone-300 backdrop-blur">
              <Zap size={14} className="text-yellow-400" /> Anime and Heroic drops live
            </div>
            <h1 className="font-display text-5xl font-black leading-none tracking-tight text-stone-50 md:text-7xl xl:text-8xl">
              Wear Earth.
              <span className="mt-2 block bg-gradient-to-r from-emerald-300 via-teal-200 to-stone-100 bg-clip-text text-transparent">
                Not Plastic.
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg font-medium leading-8 text-stone-300 lg:mx-0">
              Eco-Fit Daily is your HQ for organic activewear, fandom-led drops, bespoke sizing, and a zero-plastic shopping flow.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <Link href="/shop" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-white transition hover:scale-[1.02] hover:bg-emerald-500">
                Shop Drops <ArrowRight size={18} />
              </Link>
              <Link href="/custom" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-white backdrop-blur transition hover:bg-white/10">
                Custom Studio <Swords size={18} />
              </Link>
            </div>
          </div>

          <div className="relative hidden h-[520px] items-center justify-center lg:flex">
            <div className="animate-float absolute left-8 top-10 flex h-[420px] w-72 rotate-[-6deg] flex-col items-center justify-center overflow-hidden rounded-[42px] border border-stone-700 bg-stone-900 shadow-2xl">
              <div className="absolute h-56 w-56 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 opacity-50 blur-3xl" />
              <Leaf size={88} className="relative z-10 text-emerald-300" />
              <div className="absolute bottom-8 rounded-full border border-white/15 bg-white/10 px-6 py-2 text-sm font-black uppercase tracking-[0.22em] text-white backdrop-blur">
                100% organic
              </div>
            </div>
            <div className="animate-float absolute right-8 top-24 flex h-64 w-52 rotate-[11deg] items-center justify-center rounded-[30px] border border-stone-800 bg-stone-900 shadow-xl" style={{ animationDelay: '1s' }}>
              <Zap size={64} className="text-yellow-400/70" />
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-emerald-600 py-4 text-emerald-50 shadow-inner">
        <div className="animate-marquee whitespace-nowrap text-sm font-black uppercase tracking-[0.24em]">
          <span className="mx-8 inline-flex items-center gap-2"><Recycle size={18} /> Zero petroleum plastics</span>
          <span className="mx-8 inline-flex items-center gap-2"><Leaf size={18} /> 100% GOTS certified</span>
          <span className="mx-8 inline-flex items-center gap-2"><Wind size={18} /> Natural breathability</span>
          <span className="mx-8 inline-flex items-center gap-2"><Zap size={18} /> Capsule collabs live</span>
          <span className="mx-8 inline-flex items-center gap-2"><Recycle size={18} /> Zero petroleum plastics</span>
          <span className="mx-8 inline-flex items-center gap-2"><Leaf size={18} /> 100% GOTS certified</span>
          <span className="mx-8 inline-flex items-center gap-2"><Wind size={18} /> Natural breathability</span>
          <span className="mx-8 inline-flex items-center gap-2"><Zap size={18} /> Capsule collabs live</span>
        </div>
      </section>

      <section className="border-b border-stone-200 bg-stone-100 py-24 dark:border-stone-800 dark:bg-stone-900">
        <div className="mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.24em] text-emerald-600 dark:text-emerald-400">
              <ShieldX size={16} /> The dirty secret
            </div>
            <h2 className="font-display text-4xl font-black tracking-tight text-stone-900 dark:text-stone-50 md:text-5xl">
              Your skin absorbs everything you wear.
            </h2>
            <p className="mt-6 text-lg font-medium leading-8 text-stone-600 dark:text-stone-400">
              Petroleum-based fabrics trap heat, block airflow, and shed microplastics. Eco-Fit Daily pushes the opposite direction with organic cotton, bamboo, hemp, and wool-led blends.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex flex-wrap gap-2">
                {['Polyester', 'Nylon', 'Acrylic'].map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5 rounded-md border border-red-200 bg-red-100 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-red-700 dark:border-red-800/50 dark:bg-red-900/30 dark:text-red-400">
                    <ShieldX size={14} /> {item}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {['Organic Cotton', 'Soft Bamboo', 'Merino Wool'].map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-100 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-emerald-800 dark:border-emerald-800/50 dark:bg-emerald-900/30 dark:text-emerald-400">
                    <CheckCircle2 size={14} /> {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {[
              { icon: Wind, title: 'Breathability', body: 'Natural fibres move air and moisture without synthetic coatings.' },
              { icon: Activity, title: 'Skin Safety', body: 'Zero microplastic shedding and cleaner contact against skin.' },
              { icon: Recycle, title: 'Circular', body: 'Built to return to the earth rather than sit in landfill.' },
              { icon: ShieldCheck, title: 'Built to Last', body: 'Quality natural fabric keeps structure over time.' },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 dark:border-stone-800 dark:bg-stone-950">
                <item.icon className="mb-4 text-emerald-500" size={32} />
                <h3 className="mb-2 text-xl font-bold text-stone-900 dark:text-stone-50">{item.title}</h3>
                <p className="text-sm font-medium leading-7 text-stone-600 dark:text-stone-400">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="font-display text-4xl font-black tracking-tight text-stone-900 dark:text-stone-50 md:text-5xl">Choose Your Vibe</h2>
          <p className="mt-3 text-lg font-medium text-stone-600 dark:text-stone-400">Explore collections designed for your lifestyle and fandoms.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {collectionHighlights.map((item) => (
            <Link key={item.name} href={`/shop?collection=${encodeURIComponent(item.collection)}`} className="group relative flex h-96 items-end overflow-hidden rounded-[2rem] border border-transparent p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-2xl dark:hover:border-stone-700">
              <div className={`absolute inset-0 bg-gradient-to-t ${item.accent} opacity-95`} />
              <div className={`absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-transform duration-700 group-hover:scale-150 ${item.glow}`} />
              <div className="relative z-10">
                <h3 className="font-display text-3xl font-black text-white">{item.name}</h3>
                <p className="mt-2 max-w-xs font-medium text-stone-200">{item.description}</p>
              </div>
              <ArrowRight className="absolute right-8 top-8 z-10 text-white opacity-0 transition-all group-hover:translate-x-2 group-hover:opacity-100" size={30} />
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-stone-800 bg-stone-950 py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.24em] text-emerald-400">
              <IndianRupee size={16} /> Market reality
            </div>
            <h2 className="font-display text-5xl font-black tracking-tight md:text-6xl">
              How The Market<br /><span className="italic text-stone-300">Overcharges You</span>
            </h2>
          </div>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            {/* Left — Markup Watch panel */}
            <div className="rounded-2xl border border-stone-800 bg-stone-900 p-8 shadow-2xl">
              <p className="mb-8 text-center text-xs font-black uppercase tracking-[0.28em] text-stone-500">Markup Watch (India)</p>

              {/* Row 1 */}
              <div className="flex items-center justify-between rounded-xl border border-stone-800 bg-stone-950 px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-stone-800 text-xs font-black text-stone-400">1</span>
                  <span className="font-semibold text-stone-300">Synthetic Tee Market Price</span>
                </div>
                <span className="font-black text-red-400">₹899–₹1,499</span>
              </div>

              <div className="my-3 text-center text-xs font-black uppercase tracking-[0.2em] text-stone-600">vs</div>

              {/* Row 2 */}
              <div className="flex items-center justify-between rounded-xl border border-stone-800 bg-stone-950 px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-stone-800 text-xs font-black text-stone-400">2</span>
                  <span className="font-semibold text-stone-300">Estimated Factory Cost</span>
                </div>
                <span className="font-black text-stone-300">₹90–₹180</span>
              </div>

              <div className="my-3 text-center text-xs font-medium tracking-widest text-amber-600/80">hidden margin layers</div>

              {/* Row 3 */}
              <div className="flex items-center justify-between rounded-xl border border-stone-800 bg-stone-950 px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-stone-800 text-xs font-black text-stone-400">3</span>
                  <span className="font-semibold text-stone-300">Total Markup Seen In Market</span>
                </div>
                <span className="font-black text-amber-400">5X–10X</span>
              </div>

              {/* CTA strip */}
              <div className="mt-6 flex items-center justify-between rounded-xl bg-amber-400/90 px-6 py-4">
                <span className="text-xs font-black uppercase tracking-[0.18em] text-stone-900">You Deserve Pricing Clarity</span>
                <span className="text-right text-xl font-black uppercase leading-tight text-stone-900">No Pricing<br />Gimmicks</span>
              </div>
            </div>

            {/* Right — description + bullet points */}
            <div className="flex flex-col justify-center">
              <p className="mb-10 text-lg font-medium leading-8 text-stone-400">
                Many brands use inflated MRPs, fake slash discounts, and multi-layer commissions to justify high prices. We expose these tactics so Indian buyers can make informed decisions and avoid overpaying.
              </p>
              <ul className="space-y-7">
                {[
                  {
                    icon: <Leaf size={20} className="text-emerald-400" />,
                    title: 'Synthetic Fabric, Premium Pricing',
                    desc: 'Low-cost petroleum fabric is often sold with premium branding and inflated storytelling.',
                  },
                  {
                    icon: <Layers size={20} className="text-purple-400" />,
                    title: 'Too Many Margin Layers',
                    desc: 'Distributor, retailer, platform, and ad costs are loaded into your bill as if it is product value.',
                  },
                  {
                    icon: <BadgeAlert size={20} className="text-amber-400" />,
                    title: 'Questionable Discount Tactics',
                    desc: 'Watch out for "limited offer" pricing and artificial MRP inflation that can mislead buyers.',
                  },
                  {
                    icon: <Search size={20} className="text-sky-400" />,
                    title: 'Buy Smart, Verify First',
                    desc: 'Check fabric composition, GSM, and final payable price before trusting a "big discount" claim.',
                  },
                ].map((item) => (
                  <li key={item.title} className="flex gap-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-stone-700 bg-stone-800">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-stone-100">{item.title}</h3>
                      <p className="mt-1 text-sm font-medium leading-6 text-stone-500">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-stone-100/80 py-24 dark:bg-stone-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex items-end justify-between gap-6">
            <div>
              <h2 className="font-display text-4xl font-black tracking-tight text-stone-900 dark:text-stone-50 md:text-5xl">Trending Drops</h2>
              <p className="mt-2 text-lg font-medium text-stone-600 dark:text-stone-400">What everyone is copping right now.</p>
            </div>
            <Link href="/shop" className="hidden items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-black text-emerald-600 shadow-sm transition hover:text-emerald-500 dark:bg-stone-800 dark:text-emerald-400 md:inline-flex">
              View all <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-emerald-800 bg-emerald-950 py-16 text-emerald-50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 divide-x divide-emerald-800 px-4 text-center md:grid-cols-4 sm:px-6 lg:px-8">
          {[
            ['0%', 'Synthetic Fabric'],
            ['3+', 'Natural Fibres'],
            ['∞', 'Customizations'],
            ['100%', 'Earth Friendly'],
          ].map((item) => (
            <div key={item[1]} className="px-4">
              <span className="block text-4xl font-black text-emerald-300 md:text-5xl">{item[0]}</span>
              <p className="mt-2 text-xs font-black uppercase tracking-[0.24em] opacity-80">{item[1]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-stone-950 px-4 py-24 text-center text-white">
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <ShieldCheck size={64} className="mb-6 text-emerald-400" />
          <h2 className="font-display text-4xl font-black md:text-5xl">Join the Revolution.</h2>
          <p className="mt-6 text-xl font-medium leading-9 text-stone-300">
            Every purchase reduces synthetic dependency and funds cleaner production systems. Upgrade your wardrobe and downgrade your carbon footprint.
          </p>
          <Link href="/story" className="mt-10 inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-stone-900 transition hover:bg-emerald-400">
            Read Our Mission <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
