import { BadgeCheck, Box, Leaf, ShieldCheck } from 'lucide-react';

export function AccountView() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <p className="text-xs font-black uppercase tracking-[0.24em] text-emerald-600 dark:text-emerald-400">Account</p>
        <h1 className="mt-3 font-display text-4xl font-black tracking-tight text-stone-900 dark:text-stone-50 md:text-5xl">Your Eco-Fit Daily dashboard.</h1>
        <p className="mt-4 text-lg font-medium leading-8 text-stone-600 dark:text-stone-400">
          This route is ready for auth integration later. For now it acts as a polished account shell so the Next.js project has a complete information architecture.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {[
          { icon: Box, title: 'Recent Orders', body: 'Track shipment states and custom build timelines.' },
          { icon: ShieldCheck, title: 'Sustainability Ledger', body: 'See what each purchase displaced in synthetic material.' },
          { icon: BadgeCheck, title: 'Profile Perks', body: 'Save fit profiles, favorite fabrics, and capsule alerts.' },
        ].map((card) => (
          <div key={card.title} className="rounded-[1.75rem] border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900">
            <card.icon className="mb-4 text-emerald-500" size={30} />
            <h2 className="text-xl font-bold text-stone-900 dark:text-stone-50">{card.title}</h2>
            <p className="mt-3 text-sm font-medium leading-7 text-stone-600 dark:text-stone-400">{card.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 rounded-[2rem] border border-emerald-200 bg-emerald-50 p-8 dark:border-emerald-900/60 dark:bg-emerald-900/20">
        <div className="flex items-start gap-3">
          <Leaf className="mt-1 text-emerald-600 dark:text-emerald-400" />
          <div>
            <h3 className="text-lg font-black text-stone-900 dark:text-stone-50">Next step: connect real auth and profile storage.</h3>
            <p className="mt-2 text-sm font-medium leading-7 text-stone-700 dark:text-stone-300">
              The UI is intentionally isolated, so you can later add Clerk, Auth.js, Supabase Auth, or a custom backend without reworking the visual shell.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
