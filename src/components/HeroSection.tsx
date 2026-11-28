'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay handled
      });
    }
  }, []);

  return (
    <section className="relative min-h-[90vh] lg:min-h-[94vh] flex items-center overflow-hidden bg-slate-950">
      
      {/* 1. Full-Screen High-Definition Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/hero-poster.jpg"
          className="absolute inset-0 w-full h-full object-cover object-center"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        {/* 2. Soft, Clean Cinematic Gradient Overlay for Maximum Video Clarity */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-slate-950/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/35 to-transparent" />
      </div>

      {/* 3. Clean, Impactful, World-Class Typography & CTAs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10 w-full">
        <div className="max-w-3xl space-y-7">

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.08] drop-shadow-2xl">
            Advancing Healthcare <br />
            Through <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300">Innovation</span> & <span className="text-emerald-400">Quality</span>
          </h1>

          {/* Concise Sub-headline */}
          <p className="text-base sm:text-xl text-slate-100 font-medium leading-relaxed max-w-2xl drop-shadow-md">
            Committed to delivering reliable pharmaceutical formulations, veterinary therapeutics, and feed additive solutions across Pakistan.
          </p>

          {/* Two Clean High-End Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-3">
            <Link
              href="/products"
              className="inline-flex items-center px-8 py-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-xl shadow-emerald-950/60 hover:shadow-emerald-900/80 hover:scale-[1.02] transition-all duration-200 group"
            >
              <span>Explore Our Products</span>
              <ArrowRight className="w-4 h-4 ml-2.5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center px-8 py-4 rounded-xl font-bold text-sm text-white bg-white/10 hover:bg-white/20 border border-white/30 hover:border-white/50 backdrop-blur-md hover:scale-[1.02] transition-all duration-200 shadow-lg"
            >
              <span>Discover Our Company</span>
            </Link>
          </div>

        </div>
      </div>

      {/* 4. Seamless Transition Divider Fading into the Light CEO Section */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-50 via-slate-50/40 to-transparent pointer-events-none" />

      {/* 5. Minimal Animated Scroll Down Indicator at Bottom Center */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 text-slate-400 flex flex-col items-center pointer-events-none">
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </div>

    </section>
  );
}
