import { ShopView } from '@/components/views/shop-view';

export const metadata = {
  title: 'Shop | Eco-Fit Daily',
  description: 'Browse sustainable drop collections and configure products by collection.',
};

export default function ShopPage({ searchParams }) {
  const requestedCollection = searchParams?.collection ?? 'All';
  return <ShopView initialCollection={requestedCollection} />;
}
