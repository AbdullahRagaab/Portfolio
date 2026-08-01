// import { memo } from 'react';
// import { motion } from 'framer-motion';

// const SectionHeading = memo(function SectionHeading({ title, subtitle }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 30 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, margin: '-80px' }}
//       transition={{ duration: 0.6 }}
//       className="text-center mb-16"
//     >
//       <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs font-semibold uppercase tracking-widest text-accent mb-6">
//         <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
//         {subtitle}
//       </div>
//       <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-gradient">
//         {title}
//       </h2>
//     </motion.div>
//   );
// });

// export default SectionHeading;




import { memo } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const SectionHeading = memo(function SectionHeading({ title, subtitle }) {
  const { i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className="text-center mb-16"
    >
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs font-semibold uppercase tracking-widest text-accent mb-6">
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
        {subtitle}
      </div>
      <h2
        className={`text-4xl md:text-5xl lg:text-6xl font-bold text-gradient px-2 pb-3 ${
          isArabic
            ? 'font-arabic leading-[1.7] tracking-normal'
            : 'font-display leading-tight tracking-tight'
        }`}
      >
        {title}
      </h2>
    </motion.div>
  );
});

export default SectionHeading;