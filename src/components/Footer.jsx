import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { personalInfo } from '../data/personal';

const Footer = memo(function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-start">
            <p className="font-display font-bold text-lg text-gradient mb-1">
              {personalInfo.name}
            </p>
            <p className="text-sm text-muted">
              © {currentYear} {personalInfo.name.split(' ')[0]}. {t('footer.rights')}
            </p>
          </div>
          <p className="text-sm text-muted">{t('footer.builtWith')}</p>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
