import { getAllProducts } from '@/data/products';

export default function sitemap() {
  const baseUrl = 'https://eco-fitdaily.example.com';
  const staticRoutes = ['', '/shop', '/custom', '/story', '/wishlist', '/account'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const productRoutes = getAllProducts().map((product) => ({
    url: `${baseUrl}/products/${product.id}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...productRoutes];
}
