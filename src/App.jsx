import { useState, useEffect, Suspense, lazy, memo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import { useThrottledMouse } from './hooks/useThrottledMouse';

const AnimatedBackground3D = lazy(() => import('./components/AnimatedBackground3D'));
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
  const [bgReady, setBgReady] = useState(false);
  const mouse = useThrottledMouse(32);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    const timer = requestAnimationFrame(() => setBgReady(true));
    return () => cancelAnimationFrame(timer);
  }, []);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <div className="min-h-screen relative">
      {bgReady && (
        <Suspense fallback={null}>
          <AnimatedBackground3D mouse={mouse} intensity="full" />
        </Suspense>
      )}

      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Hero />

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
