import { memo } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import SectionHeading from './SectionHeading';

const About = memo(function About() {
  const { t } = useTranslation();

  return (
    <section id="about" className="section-container relative">
      <SectionHeading
        subtitle={t('about.subtitle')}
        title={t('about.title')}
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7 }}
        className="max-w-4xl mx-auto"
      >
        <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden group">
          <div className="absolute top-0 start-0 w-1 h-full bg-gradient-to-b from-accent via-purple-500 to-cyan-500 rounded-full" />
          <div className="absolute -top-24 -end-24 w-48 h-48 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/10 transition-colors duration-700" />

          <p className="text-lg md:text-xl text-muted leading-relaxed relative z-10">
            {t('about.summary')}
          </p>

          <div className="mt-8 flex flex-wrap gap-3 relative z-10">
            {['React.js', 'TypeScript', 'Node.js', 'MongoDB', 'REST APIs', 'RBAC'].map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="px-4 py-2 rounded-full text-sm font-medium bg-accent/10 text-accent border border-accent/20"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
});

export default About;
