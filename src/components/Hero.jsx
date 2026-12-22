import { memo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { personalInfo } from '../data/personal';

const EASE_OUT = [0.22, 1, 0.36, 1];

// one clean entrance: both halves travel in from their own side with a little
// perspective, then the page is completely still
const spring = { type: 'spring', stiffness: 22, damping: 8.5, mass: 1 };

const Hero = memo(function Hero() {
  const { t, i18n } = useTranslation();
  const reduce = useReducedMotion();
  const dir = i18n.dir() === 'rtl' ? -1 : 1;

  const handleDownloadCV = () => {
    window.open(personalInfo.cvPath, '_blank');
  };

  const handleHireMe = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const textSide = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.01 } }
    : {
        initial: { opacity: 0, x: `${-13 * dir}%`, z: -320, rotateY: 12 * dir },
        animate: { opacity: 1, x: '0%', z: 0, rotateY: 0 },
        transition: spring,
      };

  const portraitSide = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.01 } }
    : {
        initial: { opacity: 0, x: `${13 * dir}%`, z: -320, rotateY: -12 * dir },
        animate: { opacity: 1, x: '0%', z: 0, rotateY: 0 },
        transition: spring,
      };

  const socialLinks = [
    { href: personalInfo.github, label: 'GitHub' },
    { href: personalInfo.linkedin, label: 'LinkedIn' },
    { href: personalInfo.portfolio, label: 'Portfolio' },
  ];

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-surface dark:bg-surface-dark pt-16 md:pt-[4.5rem]">
      <div className="hero-stage">
        <div className="grid lg:grid-cols-[1.07fr_0.93fr] min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-4.5rem)]">
          {/* ── text half ── */}
          <motion.div
            {...textSide}
            className="relative z-10 order-2 lg:order-1 min-w-0 flex items-center px-6 sm:px-10 lg:px-12 xl:px-16 pt-8 pb-10 lg:py-16"
          >
            <div className="w-full max-w-xl mx-auto lg:mx-0">
              <motion.div
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={reduce ? { duration: 0.01 } : { duration: 0.7, delay: 0.24, ease: EASE_OUT }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm text-accent font-medium mb-6"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                {t('hero.available')}
              </motion.div>

              <motion.p
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={reduce ? { duration: 0.01 } : { duration: 0.7, delay: 0.28, ease: EASE_OUT }}
                className="text-sm uppercase tracking-[0.22em] text-muted font-semibold mb-3"
              >
                {t('hero.greeting')}
              </motion.p>

              <motion.h1
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={reduce ? { duration: 0.01 } : { duration: 0.85, delay: 0.3, ease: EASE_OUT }}
                className="font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-[clamp(2.4rem,4.7vw,4.5rem)] mb-4"
              >
                <span className="block text-slate-900 dark:text-slate-50">{personalInfo.name.split(' ').slice(0, 2).join(' ')}</span>
                <span className="block text-accent">{personalInfo.name.split(' ').slice(2).join(' ')}</span>
              </motion.h1>

              <motion.h2
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={reduce ? { duration: 0.01 } : { duration: 0.75, delay: 0.34, ease: EASE_OUT }}
                className="text-lg md:text-xl text-muted font-medium mb-7"
              >
                {t('hero.title')}
              </motion.h2>

              <motion.div
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={reduce ? { duration: 0.01 } : { duration: 0.75, delay: 0.38, ease: EASE_OUT }}
                className="flex flex-wrap gap-3 mb-6"
              >
                <button onClick={handleHireMe} className="btn-primary group">
                  {t('hero.hireMe')}
                  <svg
                    className="w-4 h-4 ms-2 inline-block group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
                <button onClick={handleDownloadCV} className="btn-secondary">
                  {t('hero.downloadCV')}
                </button>
              </motion.div>

              <motion.div
                initial={reduce ? { opacity: 0 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={reduce ? { duration: 0.01 } : { duration: 0.8, delay: 0.46 }}
                className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-muted"
              >
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                ))}
                <span className="hidden sm:inline text-muted/60">·</span>
                <span className="hidden sm:inline">
                  <a href={`mailto:${personalInfo.email}`} className="hover:text-accent transition-colors duration-300 ltr-content">
                    {personalInfo.email}
                  </a>
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* ── portrait half ── */}
          <motion.div
            {...portraitSide}
            className="hero-panel order-1 lg:order-2 relative overflow-hidden h-[42vh] min-h-[300px] lg:h-auto lg:min-h-0"
          >
            <div className="hero-field" aria-hidden="true" />
            <div className="hero-glow" aria-hidden="true" />
            <div className="hero-ring" aria-hidden="true" />

            <motion.img
              src="/hero-portrait.webp"
              alt={personalInfo.name}
              width={850}
              height={1600}
              fetchpriority="high"
              initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={reduce ? { duration: 0.01 } : { duration: 1.1, delay: 0.1, ease: EASE_OUT }}
              className="hero-portrait"
            />

            <div className="hero-seat" aria-hidden="true" />
            <div className="hero-grain" aria-hidden="true" />
          </motion.div>
        </div>
      </div>
    </section>
  );
});

export default Hero;
