import { ArrowRight, Leaf, Recycle, ShieldCheck, Wind } from 'lucide-react';
import Link from 'next/link';

export function StoryView() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="overflow-hidden rounded-[2.5rem] border border-stone-200 bg-gradient-to-br from-stone-950 via-stone-900 to-emerald-950 px-8 py-14 text-white shadow-2xl dark:border-stone-800 md:px-12">
        <p className="text-xs font-black uppercase tracking-[0.28em] text-emerald-300">Our Story</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-black tracking-tight md:text-6xl">
          We built Eco-Fit Daily to stop treating activewear like disposable plastic.
        </h1>
        <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-stone-300">
          Eco-Fit Daily carries the same bold brand idea forward, now inside a proper Next.js route structure with reusable components and a clean path to production.
        </p>
      </section>

      <section className="grid gap-6 py-16 md:grid-cols-3">
        {[
          { icon: Recycle, title: 'Material honesty', body: 'We foreground what the garment is actually made from and why it matters.' },
          { icon: Wind, title: 'Performance by nature', body: 'Breathability, comfort, and durability come from fibre choice, not marketing noise.' },
          { icon: ShieldCheck, title: 'Transparent pricing', body: 'No fake markdown theatre. Just product value you can reason about.' },
        ].map((item) => (
          <div key={item.title} className="rounded-[1.75rem] border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900">
            <item.icon className="mb-4 text-emerald-500" size={30} />
            <h2 className="text-xl font-bold text-stone-900 dark:text-stone-50">{item.title}</h2>
            <p className="mt-3 text-sm font-medium leading-7 text-stone-600 dark:text-stone-400">{item.body}</p>
          </div>
        ))}
      </section>

      <section className="rounded-[2rem] border border-stone-200 bg-stone-100 p-8 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-black uppercase tracking-[0.24em] text-emerald-600 dark:text-emerald-400">
              <Leaf size={16} /> Built for the next step
            </div>
            <h2 className="font-display text-3xl font-black tracking-tight text-stone-900 dark:text-stone-50">Ready for real catalog, CMS, and checkout integrations.</h2>
          </div>
          <Link href="/custom" className="inline-flex items-center gap-2 rounded-2xl bg-stone-900 px-6 py-4 text-sm font-black uppercase tracking-[0.18em] text-white dark:bg-emerald-500 dark:text-stone-950">
            Open Custom Studio <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
