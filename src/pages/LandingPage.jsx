import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Hero } from '../components/sections/Hero';
import { Stats } from '../components/sections/Stats';
import { Paths } from '../components/sections/Paths';
import { Features } from '../components/sections/Features';
import { Roadmap } from '../components/sections/Roadmap';
import { Testimonials } from '../components/sections/Testimonials';
import { Newsletter } from '../components/sections/Newsletter';
import { Footer } from '../components/layout/Footer';

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-bg-main text-text-primary overflow-x-hidden">
      {/* Global Theme-aware Radial Glow Details */}
      <div className="absolute top-[-10%] right-[-10%] w-[550px] h-[550px] rounded-full bg-accent-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-[35%] left-[-10%] w-[450px] h-[450px] rounded-full bg-accent-secondary/3 blur-[100px] pointer-events-none" />

      {/* Sticky Top Header */}
      <Navbar />
      
      {/* Body Content */}
      <main>
        <Hero />
        <Stats />
        <Paths />
        <Features />
        <Roadmap />
        <Testimonials />
        <Newsletter />
      </main>

      {/* Footer Bottom Info */}
      <Footer />
    </div>
  );
}
