import { notFound } from 'next/navigation';
import { ProductDetailView } from '@/components/views/product-detail-view';
import { getAllProducts, getProductById } from '@/data/products';

export function generateStaticParams() {
  return getAllProducts().map((product) => ({ id: product.id }));
}

export function generateMetadata({ params }) {
  const product = getProductById(params.id);

  if (!product) {
    return {
      title: 'Product Not Found | Eco-Fit Daily',
    };
  }

  return {
    title: `${product.name} | Eco-Fit Daily`,
    description: product.description,
  };
}

export default function ProductPage({ params }) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  return <ProductDetailView product={product} />;
}
