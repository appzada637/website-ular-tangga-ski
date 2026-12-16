/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { FeaturesBento } from './components/FeaturesBento';
import { Footer } from './components/Footer';
import { GameShowcase } from './components/GameShowcase';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { StorySection } from './components/StorySection';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('ular-tangga-theme', theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div
      className={`min-h-screen bg-slate-50 text-slate-900 transition-colors duration-500 ease-in-out dark:bg-zinc-950 dark:text-zinc-100 ${
        theme === 'dark' ? 'dark' : ''
      }`}
    >
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <HeroSection />
        <GameShowcase />
        <StorySection />
        <FeaturesBento />
      </main>
      <Footer />
    </div>
  );
}
