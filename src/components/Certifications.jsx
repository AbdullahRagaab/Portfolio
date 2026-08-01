import { memo } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import SectionHeading from './SectionHeading';

const Certifications = memo(function Certifications() {
  const { t } = useTranslation();

  const spokenLanguages = [
    { name: 'Arabic', level: 'Native', flag: '🇪🇬' },
    { name: 'English', level: 'Advanced', flag: '🇬🇧' },
    { name: 'Spanish', level: 'Intermediate', flag: '🇪🇸' },
  ];

  return (
    <section id="certifications" className="section-container relative">
      <SectionHeading
        subtitle={t('certifications.subtitle')}
        title={t('certifications.title')}
      />

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-2xl p-8 hover:border-accent/30 transition-all duration-500 group"
        >
          <div className="p-3 rounded-xl bg-accent/10 text-accent w-fit mb-5 group-hover:bg-accent group-hover:text-white transition-all">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            </svg>
          </div>
          <h3 className="text-xl font-display font-bold mb-1">{t('certifications.academy')}</h3>
          <p className="text-accent font-medium mb-2">{t('certifications.diploma')}</p>
          <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-accent/10 text-accent">
            {t('certifications.period')}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-2xl p-8 hover:border-accent/30 transition-all duration-500"
        >
          <div className="p-3 rounded-xl bg-accent/10 text-accent w-fit mb-5">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
            </svg>
          </div>
          <h3 className="text-xl font-display font-bold mb-4">{t('certifications.languagesTitle')}</h3>
          <div className="space-y-3">
            {spokenLanguages.map((lang, i) => (
              <motion.div
                key={lang.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between p-3 rounded-xl bg-accent/5 border border-accent/10"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{lang.flag}</span>
                  <span className="font-medium">{lang.name}</span>
                </div>
                <span className="text-sm text-muted">{lang.level}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
});

export default Certifications;
