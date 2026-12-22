import { Suspense, lazy, memo } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { personalInfo } from '../data/personal';
import HeroStatic from './hero3d/HeroStatic';
import { useMediaQuery } from '../hooks/useMediaQuery';

// The 3D room is its own chunk: the hero paints instantly with the static
// version and swaps to the scene once three.js has loaded.
const HeroScene = lazy(() => import('./hero3d/HeroScene'));

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const Hero = memo(function Hero({ darkMode = false }) {
  const { t } = useTranslation();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const handleDownloadCV = () => {
    window.open(personalInfo.cvPath, '_blank');
  };

  const handleHireMe = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const contactItems = [
    {
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      text: personalInfo.location,
    },
    {
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      text: personalInfo.phone,
      href: `tel:${personalInfo.phone.replace(/\s/g, '')}`,
    },
    {
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      text: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
  ];

  const socialLinks = [
    { href: personalInfo.github, label: 'GitHub' },
    { href: personalInfo.linkedin, label: 'LinkedIn' },
    { href: personalInfo.portfolio, label: 'Portfolio' },
  ];

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        {isDesktop && (
          <Suspense fallback={<HeroStatic darkMode={darkMode} variant="desktop" />}>
            <HeroScene darkMode={darkMode} variant="desktop" />
          </Suspense>
        )}
      </div>

      <div
        className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_at_62%_42%,transparent_42%,rgba(248,249,252,0.55)_100%)] dark:bg-[radial-gradient(ellipse_at_62%_42%,transparent_36%,rgba(10,10,18,0.8)_100%)] lg:block"
        aria-hidden="true"
      />

      <div className="section-container relative z-10 w-full pt-24 pb-14 md:pb-16">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-1 h-[28vh] min-h-[190px] w-full overflow-hidden sm:h-[34vh] lg:hidden">
            {!isDesktop && (
              <Suspense fallback={<HeroStatic darkMode={darkMode} variant="mobile" />}>
                <HeroScene darkMode={darkMode} variant="mobile" />
              </Suspense>
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-surface to-transparent dark:from-surface-dark" />
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="order-2 text-center lg:order-1 lg:text-start"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm text-accent font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              {t('hero.available')}
            </motion.div>

            <motion.p variants={itemVariants} className="text-lg text-muted font-medium mb-2">
              {t('hero.greeting')}
            </motion.p>

            <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight mb-4 leading-[1.1]">
              <span className="text-gradient">{personalInfo.name}</span>
            </motion.h1>

            <motion.h2 variants={itemVariants} className="text-xl md:text-2xl lg:text-3xl font-semibold text-muted mb-8">
              {t('hero.title')}
            </motion.h2>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
              {contactItems.map((item) => (
                item.href ? (
                  <a
                    key={item.text}
                    href={item.href}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl glass-card text-sm text-muted hover:text-accent hover:border-accent/30 transition-all duration-300"
                  >
                    {item.icon}
                    <span className="ltr-content">{item.text}</span>
                  </a>
                ) : (
                  <span
                    key={item.text}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl glass-card text-sm text-muted"
                  >
                    {item.icon}
                    <span className="ltr-content">{item.text}</span>
                  </span>
                )
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <button onClick={handleHireMe} className="btn-primary group">
                {t('hero.hireMe')}
                <svg className="w-4 h-4 ms-2 inline-block group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button onClick={handleDownloadCV} className="btn-secondary">
                {t('hero.downloadCV')}
              </button>
            </motion.div>

            <motion.div variants={itemVariants} className="flex gap-3 justify-center lg:justify-start">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl glass-card text-sm font-medium text-muted hover:text-accent hover:border-accent/40 transition-all duration-300 hover:-translate-y-0.5"
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          </motion.div>

          <div className="order-2 hidden lg:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
});

export default Hero;
