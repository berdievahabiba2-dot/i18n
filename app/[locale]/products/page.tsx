import { useTranslations } from 'next-intl';
import ProductCard from '@/components/ProductCard';

const products = [
  { id: 'home', price: 1500 },
  { id: 'pro', price: 3200 },
  { id: 'overlock', price: 2400 },
];

export default function ProductsPage() {
  const t = useTranslations('products');

  return (
    <>
      <h1 className="page-title">{t('title')}</h1>
      <section className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} id={p.id} price={p.price} />
        ))}
      </section>
      <footer>© 2026</footer>
    </>
  );
}