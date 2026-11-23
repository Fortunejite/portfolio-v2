'use client';

import About from '@/components/About';
import AnimatedBackground from '@/components/Background';
import ContactPage from '@/components/Contact';
import Home from '@/components/Home';
import { useHasLoaded } from '@/components/loadedContext';
import Navbar from '@/components/Navbar';
import Portfolio from '@/components/Portfolio';
import WelcomeScreen from '@/components/WelcomeScreen';
import { AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function HomePage() {
  const [showWelcome, setShowWelcome] = useState(true);
  const { setIsLoaded, isLoaded } = useHasLoaded();

  const onLoadComplete = () => {
    setShowWelcome(false);
    setIsLoaded(true);
    // Refresh AOS once welcome screen transitions out so elements in view animate properly
    setTimeout(() => {
      AOS.refresh();
    }, 100);
  };

  useEffect(() => {
    // If user already loaded or navigated back
    if (isLoaded) {
      setShowWelcome(false);
    }
  }, [isLoaded]);

  return (
    <>
      <AnimatePresence>
        {showWelcome && !isLoaded && (
          <WelcomeScreen onLoadingComplete={onLoadComplete} />
        )}
      </AnimatePresence>

      <Navbar />
      <AnimatedBackground />
      <main className="overflow-x-clip relative z-10 w-full min-h-dvh">
        <Home />
        <About />
        <Portfolio />
        <ContactPage />
      </main>
      <footer className="relative z-10">
        <center>
          <hr className="my-3 border-gray-400 opacity-15 sm:mx-auto lg:my-6 text-center" />
          <span className="block text-sm pb-4 text-gray-500 text-center dark:text-gray-400">
            © {new Date().getFullYear()} Fortune™ . All Rights Reserved.
          </span>
        </center>
      </footer>
    </>
  );
}
