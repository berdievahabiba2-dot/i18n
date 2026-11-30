import { useTranslations } from 'next-intl';

export default function ProductCard({ id, price }: { id: string; price: number }) {
  const t = useTranslations('products');

  return (
    <div className="card">
      <div className="card-img">🪡</div>
      <h3>{t(`items.${id}.name`)}</h3>
      <p>{t(`items.${id}.text`)}</p>
      <b>{price} {t('currency')}</b>
      <button className="btn">{t('buy')}</button>
    </div>
  );
}