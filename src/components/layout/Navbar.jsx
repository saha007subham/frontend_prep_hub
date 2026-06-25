import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, Terminal } from 'lucide-react';
import { ThemeToggle } from '../ui/ThemeToggle';
import { Button } from '../ui/Button';
import { Container } from '../common/Container';
import { navLinks } from '../../data/mockData';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-bg-main/80 backdrop-blur-md border-border-custom/70 shadow-premium'
          : 'bg-transparent border-transparent'
      }`}
    >
      <Container>
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2.5 group focus:outline-none">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-accent-primary to-accent-secondary flex items-center justify-center shadow-premium group-hover:scale-105 transition-transform duration-200">
              <Terminal className="w-5 h-5 text-white" />
            </div>
            <span className="font-extrabold text-base sm:text-lg tracking-tight bg-gradient-to-r from-text-primary to-text-secondary bg-clip-text text-transparent group-hover:opacity-90 transition-opacity">
              Frontend Prep Hub
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3.5 py-2 rounded-lg text-sm font-semibold text-text-secondary hover:text-text-primary hover:bg-surface-secondary/40 transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Search Trigger */}
            <button
              className="p-2.5 rounded-xl border border-border-custom/40 bg-surface-secondary/20 hover:bg-surface-secondary/50 text-text-secondary hover:text-text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-accent-primary/40 cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-4.5 h-4.5" />
            </button>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Login */}
            <Button variant="ghost" className="px-4 py-2 text-sm sm:text-base font-semibold">
              Login
            </Button>

            {/* Get Started */}
            <Button variant="primary" className="py-2.5 px-4.5 text-sm sm:text-sm font-bold">
              Get Started
            </Button>
          </div>

          {/* Mobile Actions & Menu Trigger (Large Screen Toggle also) */}
          <div className="flex lg:hidden items-center space-x-2">
            <div className="hidden sm:flex items-center space-x-2 mr-2">
              <button
                className="p-2.5 rounded-xl border border-border-custom/40 bg-surface-secondary/20 hover:bg-surface-secondary/50 text-text-secondary hover:text-text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-accent-primary/40 cursor-pointer"
                aria-label="Search"
              >
                <Search className="w-4.5 h-4.5" />
              </button>
              <Button variant="ghost" className="px-4 py-2 text-sm font-semibold">
                Login
              </Button>
              <Button variant="primary" className="py-2.5 px-4.5 text-sm font-bold">
                Get Started
              </Button>
            </div>
            <ThemeToggle />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-xl border border-border-custom/40 bg-surface-secondary/20 hover:bg-surface-secondary/50 text-text-secondary hover:text-text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-accent-primary/40 cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden border-t border-border-custom bg-surface overflow-hidden shadow-premium"
          >
            <Container className="py-5 flex flex-col space-y-4">
              {/* Search Bar */}
              <div className="relative flex lg:hidden">
                <input
                  type="text"
                  placeholder="Search roadmaps, questions, code..."
                  className="w-full bg-surface-secondary/50 border border-border-custom rounded-xl py-2.5 pl-10 pr-4 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent-primary/40"
                />
                <Search className="w-4.5 h-4.5 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>

              {/* Links */}
              <div className="flex flex-col space-y-1.5">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="px-3 py-2.5 rounded-xl text-base font-semibold text-text-secondary hover:text-text-primary hover:bg-surface-secondary/50 transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              {/* Action CTAs for mobile size */}
              <div className="flex flex-col sm:hidden space-y-3 pt-3 border-t border-border-custom/50">
                <Button variant="outline" className="w-full justify-center">
                  Login
                </Button>
                <Button variant="primary" className="w-full justify-center">
                  Get Started
                </Button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
