import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import LangSwitcher from './LangSwitcher';

export default function Header() {
  const t = useTranslations('nav');

  return (
    <header className="header">
      <b>🧵 Darzi</b>
      <nav>
        <Link href="/">{t('home')}</Link>
        <Link href="/products">{t('products')}</Link>
      </nav>
      <LangSwitcher />
    </header>
  );
}