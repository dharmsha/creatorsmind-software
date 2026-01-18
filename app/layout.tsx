"use client"; // Animation ke liye ise client component banana padega

import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';

import { ReactNode, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

// Metadata ko alag file mein rakhna padta hai agar "use client" use ho raha ho, 
// par abhi ke liye main simple rakh raha hoon.

export default function RootLayout({ children }: { children: ReactNode }) {
  // Mouse coordinates track karne ke liye
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spotlight ko smooth banane ke liye Spring physics
  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Mouse ki position update ho rahi hai
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-black selection:bg-blue-500/30">
        {/* JSpark jaisa Gradient Spotlight Layer */}
        <motion.div
          className="pointer-events-none fixed inset-0 z-30"
          style={{
            background: `radial-gradient(650px circle at ${smoothX}px ${smoothY}px, rgba(59, 130, 246, 0.15), transparent 80%)`,
          }}
        />

        {/* Baki ka UI */}
        <Header />
        <main className="flex-grow relative z-10">{children}</main>
        <Footer />

        {/* Optional: Subtle Background Grid ya Noise texture jo spotlight se chamke */}
        <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 pointer-events-none z-20"></div>
      </body>
    </html>
  );
}