'use client';

import React from 'react';
import { Target, Eye, ShieldCheck, HeartPulse, Sparkles, CheckCircle2 } from 'lucide-react';
import { companyData } from '@/data/company';

export default function MissionVisionValues() {
  const cards = [
    {
      title: "Our Mission",
      badge: "Purpose & Dedication",
      icon: Target,
      color: "emerald",
      headline: "Protecting Health, Sustaining Livelihoods",
      description:
        "To formulate dependable veterinary therapeutics and healthcare formulations that farmers, veterinarians, and doctors can rely on with complete confidence. We bridge modern pharmaceutical standards with real farm needs to protect animal health and support agricultural prosperity.",
      points: [
        "Verified batch quality and honest potency",
        "Direct field support for farmers and veterinary doctors",
        "Dependable, fair distribution across every district of Pakistan"
      ]
    },
    {
      title: "Our Vision",
      badge: "Looking Forward",
      icon: Eye,
      color: "indigo",
      headline: "Setting the Standard of Pharmaceutical Trust",
      description:
        "To stand as Pakistan's most respected pharmaceutical manufacturer — known not just for modern cGMP facilities, but for our genuine dedication to animal wellness, food security, and human vitality.",
      points: [
        "Continuous advancement in sterile injectable & water-soluble technologies",
        "Targeted solutions designed specifically for local climatic and disease challenges",
        "Building lasting national trust through ethical, transparent medicine"
      ]
    },
    {
      title: "Our Core Values",
      badge: "What Guides Us",
      icon: ShieldCheck,
      color: "teal",
      headline: "Integrity, Responsibility & Respect for Life",
      description:
        "Every decision we make starts with a simple commitment: never cut corners on quality at any cost. We treat every single batch as a solemn promise to the people whose livelihoods and health depend on our work.",
      points: [
        "Complete honesty in batch testing and laboratory certificates",
        "Unwavering respect for animal welfare and environmental safety",
        "Long-term partnerships built on fair dealing and prompt support"
      ]
    }
  ];

  return (
    <section className="py-12 lg:py-16 bg-slate-50 relative overflow-hidden">
      {/* Decorative subtle dot background */}
      <div className="absolute inset-0 bg-dot-subtle pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Guiding Principles</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Mission, Vision & Core Values
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            The strategic foundations shaping our research, operational discipline, and commitment to healthcare excellence across Pakistan and beyond.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.10)] hover:shadow-[0_16px_48px_rgba(0,0,0,0.16)] border border-slate-200/80 hover:border-emerald-300 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
                      {card.badge}
                    </span>
                    <div className="p-3.5 rounded-xl bg-slate-50 text-[#1E1B64] group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-200">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Title & Headline */}
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    {card.title}
                  </h3>
                  <h4 className="text-sm font-semibold text-emerald-700 mb-4">
                    {card.headline}
                  </h4>

                  {/* Body Text */}
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {card.description}
                  </p>
                </div>

                {/* Bullet Points */}
                <div className="pt-6 border-t border-slate-100 space-y-2.5">
                  {card.points.map((pt, pIdx) => (
                    <div key={pIdx} className="flex items-start space-x-2 text-xs text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
