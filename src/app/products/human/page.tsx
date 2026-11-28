'use client';

import React from 'react';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { 
  HeartPulse, 
  Clock, 
  ArrowRight, 
  Bird, 
  Beef, 
  ShieldCheck, 
  Sparkles, 
  Mail 
} from 'lucide-react';
import { companyData } from '@/data/company';

export default function HumanProductsPage() {
  return (
    <>
      <PageHeader
        badge="Future Expansion"
        title="Human Healthcare"
        subtitle="Our upcoming therapeutic division currently in development."
        breadcrumbs={[
          { label: 'Products', href: '/products' },
          { label: 'Human Healthcare' }
        ]}
      />

      {/* Clean, Minimal, High-Impact Coming Soon Section */}
      <section className="py-24 lg:py-32 bg-white relative overflow-hidden flex items-center justify-center">
        {/* Subtle background ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute inset-0 bg-dot-subtle opacity-30 pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          
          {/* Top Status Pill */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-slate-900 text-white text-xs font-semibold tracking-wider uppercase shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Strategic Future Milestone</span>
          </div>

          {/* Large Prominent Coming Soon Display */}
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-7xl font-black text-slate-900 tracking-tight">
              COMING <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-500 to-[#1E1B64]">SOON</span>
            </h1>
            <p className="text-xl sm:text-2xl font-bold text-slate-700">
              Eenzee Pharma Human Healthcare Division
            </p>
          </div>

          {/* Concise Professional Explanation */}
          <p className="text-base sm:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed font-normal">
            We are currently serving the market through our commercial <strong className="text-slate-800 font-semibold">Poultry</strong> and <strong className="text-slate-800 font-semibold">Livestock</strong> healthcare divisions. Our Human Healthcare therapeutics are part of our upcoming expansion plan.
          </p>

          {/* 3 Clean Minimal Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 max-w-3xl mx-auto text-left">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-sm">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                <Sparkles className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">In Formulation</h4>
              <p className="text-xs text-slate-500 mt-1">Essential clinical therapeutics and hospital intravenous lines in development.</p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-sm">
              <div className="w-9 h-9 rounded-xl bg-indigo-100 text-[#1E1B64] flex items-center justify-center mb-3">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">Quality Benchmark</h4>
              <p className="text-xs text-slate-500 mt-1">Formulated under the same promise: &ldquo;{companyData.tagline}&rdquo;.</p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-sm">
              <div className="w-9 h-9 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center mb-3">
                <Clock className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">Future Launch</h4>
              <p className="text-xs text-slate-500 mt-1">Registration dossiers and manufacturing validation in preparation.</p>
            </div>
          </div>

          {/* Direct Actions: Explore active categories or inquire */}
          <div className="pt-6 space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/products/poultry"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-[#1E1B64] hover:bg-[#27237e] text-white font-bold text-xs shadow-md transition-all group"
              >
                <Bird className="w-4 h-4 text-emerald-400" />
                <span>Explore Poultry Healthcare</span>
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/products/livestock"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all group"
              >
                <Beef className="w-4 h-4" />
                <span>Explore Cattle & Livestock</span>
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="pt-2">
              <Link
                href="/contact?subject=Future+Human+Healthcare+Inquiry"
                className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-700 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Have questions regarding our future roadmap? Contact our corporate team</span>
              </Link>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
