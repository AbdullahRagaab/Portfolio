import { memo } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import SectionHeading from './SectionHeading';
import { experienceData } from '../data/experience';

const Experience = memo(function Experience() {
  const { t } = useTranslation();

  return (
    <section id="experience" className="section-container relative">
      <SectionHeading
        subtitle={t('experience.subtitle')}
        title={t('experience.title')}
      />

      <div className="max-w-4xl mx-auto relative">
        <div className="absolute start-6 md:start-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-accent/20 to-transparent hidden sm:block" />

        <div className="space-y-8">
          {experienceData.map((job, index) => {
            const jobT = t(`experience.jobs.${job.id}`, { returnObjects: true });
            const bullets = Array.isArray(jobT?.bullets) ? jobT.bullets : [];

            return (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative ps-0 sm:ps-16 md:ps-20"
              >
                <div className="absolute start-4 md:start-6 top-8 w-4 h-4 rounded-full bg-accent border-4 border-surface dark:border-surface-dark shadow-lg shadow-accent/30 hidden sm:block" />

                <div className="glass-card rounded-2xl p-6 md:p-8 hover:border-accent/30 transition-all duration-500 group">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-display font-bold text-foreground group-hover:text-accent transition-colors">
                        {job.company}
                      </h3>
                      <p className="text-accent font-medium mt-1">{jobT?.role}</p>
                      {jobT?.context && (
                        <p className="text-sm text-muted mt-1">{jobT.context}</p>
                      )}
                    </div>
                    <span className="inline-flex px-4 py-1.5 rounded-full text-xs font-semibold bg-accent/10 text-accent whitespace-nowrap self-start">
                      {job.period}
                    </span>
                  </div>

                  {job.links.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {job.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-accent hover:underline flex items-center gap-1"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}

                  <ul className="space-y-3">
                    {bullets.map((bullet, i) => (
                      <li key={i} className="flex gap-3 text-muted leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
});

export default Experience;
