import { useState, useEffect, Suspense, lazy, memo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';

const About = lazy(() => import('./components/About'));
const Experience = lazy(() => import('./components/Experience'));
const Skills = lazy(() => import('./components/Skills'));
const Education = lazy(() => import('./components/Education'));
const Certifications = lazy(() => import('./components/Certifications'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

const SectionFallback = memo(function SectionFallback() {
  return <div className="section-container min-h-[200px]" aria-hidden="true" />;
});

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <div className="min-h-screen relative">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-mesh opacity-30 dark:opacity-20" aria-hidden="true" />

      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Hero darkMode={darkMode} />

      <Suspense fallback={<SectionFallback />}>
        <About />
        <Experience />
        <Skills />
      </Suspense>

      <Projects />

      <Suspense fallback={<SectionFallback />}>
        <Education />
        <Certifications />
        <Contact />
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
