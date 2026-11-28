'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Factory, 
  ShieldCheck, 
  FlaskConical, 
  Truck, 
  Stethoscope, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  Award,
  Layers
} from 'lucide-react';
import { servicesData } from '@/data/services';

const iconMap: Record<string, React.ElementType> = {
  Factory,
  ShieldCheck,
  FlaskConical,
  Truck,
  Stethoscope
};

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-white via-slate-50/60 to-white relative overflow-hidden">
      {/* 3D Decorative Ambient Background Elements */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-indigo-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-dot-subtle opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Institutional Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Integrated Services from Formulation to Farm
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              We leverage modern industrial manufacturing facilities, rigorous analytical testing, and veterinary field support to deliver dependable healthcare solutions.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 hover:border-emerald-300 text-xs font-bold transition-all shadow-sm hover:shadow shrink-0 group"
          >
            <span>Explore All 5 Divisions</span>
            <ArrowRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 5 Core Services Grid with 3D Depth */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => {
            const Icon = iconMap[service.iconName] || Factory;
            return (
              <div
                key={service.id}
                className="group relative bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:shadow-[0_20px_50px_rgba(16,185,129,0.14)] hover:border-emerald-400/80 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Service Image Banner with 3D Vignette & Glass Pill */}
                  <div className="relative h-52 w-full overflow-hidden bg-slate-900">
                    <Image
                      src={service.imageUrl}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-108 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                    
                    {/* Top Capability Counter Badge */}
                    <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-slate-950/60 backdrop-blur-md text-[10px] font-bold tracking-wider text-slate-200 border border-white/10">
                      DIV 0{index + 1}
                    </div>

                    {/* Floating Icon Badge with Glassmorphism */}
                    <div className="absolute bottom-4 left-4 p-3 rounded-2xl bg-white/95 backdrop-blur-md text-[#1E1B64] shadow-xl border border-white/40 flex items-center space-x-2.5">
                      <div className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-slate-900 hidden sm:inline-block">cGMP Compliant</span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 space-y-4">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {service.shortDescription}
                    </p>

                    {/* Key Capabilities Preview with Checkmarks */}
                    <div className="pt-3 border-t border-slate-100 space-y-2">
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                        Core Capabilities
                      </p>
                      {service.capabilities.slice(0, 3).map((cap, cIdx) => (
                        <div key={cIdx} className="flex items-center space-x-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="truncate">{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-6 pt-0">
                  <Link
                    href={`/services#${service.id}`}
                    className="inline-flex items-center justify-between w-full py-2.5 px-4 rounded-xl bg-slate-50 group-hover:bg-emerald-600 text-xs font-bold text-slate-800 group-hover:text-white transition-all duration-200 border border-slate-200/60 group-hover:border-emerald-600 shadow-sm"
                  >
                    <span>View Technical Specifications</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom 3D Contract Manufacturing Feature Banner */}
        <div className="mt-14 p-8 rounded-3xl bg-gradient-to-r from-[#0C1222] via-[#111827] to-[#0C1222] text-white flex flex-col lg:flex-row items-center justify-between gap-6 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex items-center space-x-5 relative z-10">
            <div className="p-4 rounded-2xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 shadow-inner">
              <Award className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300">
                  cGMP & DRAP Validated
                </span>
                <span className="text-xs text-slate-400">• Institutional Inquiries</span>
              </div>
              <h4 className="text-lg font-bold text-white">Need Custom Formulation or Toll Manufacturing?</h4>
              <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
                Partner with Eenzee Pharma for sterile injectables, liquid oral suspensions, or water-soluble veterinary powder batches backed by analytical Certificates of Analysis (CoA).
              </p>
            </div>
          </div>
          
          <Link
            href="/contact?subject=Toll+Manufacturing+Inquiry"
            className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shrink-0 transition-all shadow-lg shadow-emerald-950/40 hover:scale-105 relative z-10"
          >
            Inquire About Facility Terms
          </Link>
        </div>

      </div>
    </section>
  );
}
