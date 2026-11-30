import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

export default function HomePage() {
  const t = useTranslations();

  return (
    <>
      <section className="hero">
        <div>
          <h1>{t('hero.title')}</h1>
          <p>{t('hero.text')}</p>
          <Link href="/products" className="btn">{t('hero.button')}</Link>
        </div>
        <div className="hero-img">🧵</div>
      </section>

      <section className="grid">
        {['quality', 'warranty', 'delivery'].map((key) => (
          <div className="card" key={key}>
            <h3>{t(`features.${key}.title`)}</h3>
            <p>{t(`features.${key}.text`)}</p>
          </div>
        ))}
      </section>

      <footer>{t('footer.rights')}</footer>
    </>
  );
}