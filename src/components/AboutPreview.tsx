'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ShieldCheck, 
  FlaskConical, 
  Award, 
  ArrowRight, 
  CheckCircle2, 
  Microscope,
  FileBadge
} from 'lucide-react';
import { companyData } from '@/data/company';

export default function AboutPreview() {
  const highlights = [
    {
      title: "Strict cGMP Adherence",
      desc: "Formulated and packaged in state-of-the-art cleanroom environments with automated environmental controls."
    },
    {
      title: "Dual Veterinary & Human Focus",
      desc: "Specialized portfolios engineered for poultry vitality, dairy herd health, and vital human therapeutic needs."
    },
    {
      title: "Advanced In-House Analytical Labs",
      desc: "Every raw material and finished product undergoes thorough HPLC assays, microbial testing, and stability profiling."
    },
    {
      title: "Reliable Cold-Chain & Distribution",
      desc: "Prompt logistics network ensuring biological and therapeutic integrity from factory to farm and pharmacy."
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Composite (Cols 6) */}
          <div className="lg:col-span-6 relative">
            {/* Primary Main Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-100 z-10">
              <div className="relative h-80 sm:h-[420px] w-full">
                <Image
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80"
                  alt="Eenzee Pharma Laboratory and Cleanroom"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            {/* Secondary Accent Image (Overlapping) */}
            <div className="absolute -bottom-10 -right-6 hidden sm:block w-64 h-64 rounded-2xl overflow-hidden shadow-2xl border-4 border-white z-20">
              <Image
                src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=800&q=80"
                alt="Automated Pharmaceutical Production"
                fill
                className="object-cover object-center"
              />
            </div>

            {/* Experience / Slogan Badge */}
            <div className="absolute -top-6 -left-6 z-20 bg-[#1E1B64] text-white p-5 rounded-2xl shadow-xl max-w-xs border border-indigo-900/50">
              <p className="text-xs uppercase tracking-wider text-emerald-400 font-bold">Our Promise</p>
              <p className="text-sm font-semibold mt-1">
                &ldquo;{companyData.tagline}&rdquo;
              </p>
            </div>
          </div>

          {/* Right Column: Narrative & Pillars (Cols 6) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              <Microscope className="w-3.5 h-3.5 text-emerald-600" />
              <span>About Our Company</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Pioneering Pharmaceutical Quality & Reliability
            </h2>

            <p className="text-base text-slate-600 leading-relaxed">
              At <strong className="text-slate-900">{companyData.name}</strong>, we believe healthcare excellence begins with uncompromising scientific rigor. Rooted in research and modern pharmaceutical engineering, our facility manufactures a diverse spectrum of human and veterinary therapeutics that farmers, veterinarians, and healthcare practitioners rely upon daily.
            </p>

            <p className="text-sm text-slate-500 leading-relaxed">
              Whether formulating life-saving calcium infusions for dairy herds, high-potency water-soluble antibiotics for commercial poultry flocks, or essential oral therapeutics for human wellness, our operations follow verified cGMP protocols and international pharmacopeial standards.
            </p>

            {/* Key Quality Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {highlights.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-emerald-200 transition-colors">
                  <div className="flex items-center space-x-2 text-[#1E1B64] font-bold text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA Link */}
            <div className="pt-4 flex items-center space-x-6">
              <Link
                href="/about"
                className="inline-flex items-center px-6 py-3 rounded-xl font-bold text-sm text-white bg-[#1E1B64] hover:bg-[#282485] shadow-md hover:shadow-lg transition-all group"
              >
                <span>Read Full Company Profile</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/manufacturing"
                className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 underline-offset-4 hover:underline"
              >
                Explore Manufacturing Facility
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
