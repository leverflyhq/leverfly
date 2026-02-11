import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { LazyMotion, domAnimation, AnimatePresence, motion } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Aurora from './components/Aurora';

// Lazy Load Pages for Performance
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const HowWeWork = lazy(() => import('./pages/HowWeWork'));
const Industries = lazy(() => import('./pages/Industries'));
const Technology = lazy(() => import('./pages/Technology'));
const Contact = lazy(() => import('./pages/Contact'));

// Loading Screen Component
const PageLoader = () => (
  <div className="h-screen w-full flex items-center justify-center bg-[var(--color-void)]">
    <div className="w-12 h-12 border-2 border-white/20 border-t-[var(--color-accent)] rounded-full animate-spin" />
  </div>
);

// Animated page wrapper for transitions
const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
  >
    {children}
  </motion.div>
);

// Animated routes component
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<PageLoader />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/services" element={<PageTransition><Services /></PageTransition>} />
          <Route path="/how-we-work" element={<PageTransition><HowWeWork /></PageTransition>} />
          <Route path="/industries" element={<PageTransition><Industries /></PageTransition>} />
          <Route path="/technology" element={<PageTransition><Technology /></PageTransition>} />
          <Route path="/about" element={<PageTransition><About /></PageTransition>} />
          <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
};

function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <LazyMotion features={domAnimation}>
        <div className="relative min-h-screen w-full bg-[var(--color-void)] text-white selection:bg-[var(--color-accent)] selection:text-white">
        
        {/* Interactive Aurora Background */}
        <Aurora />
        <div className="noise" />
        
        <Navigation />
        
        <main className="relative z-10 w-full">
          <AnimatedRoutes />
        </main>
        
        <Footer />
      </div>
      </LazyMotion>
    </Router>
    </HelmetProvider>
  );
}

export default App;
