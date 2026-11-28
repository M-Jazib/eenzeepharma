'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ShieldCheck, 
  FlaskConical, 
  Factory, 
  Gauge, 
  CheckCircle2, 
  ArrowRight, 
  Microscope,
  FileCheck
} from 'lucide-react';
import { companyData } from '@/data/company';

export default function ManufacturingQuality() {
  const facilityPillars = [
    {
      title: "Class 100/10,000 Cleanrooms",
      desc: "HEPA filtration systems with positive differential air pressure to prevent environmental particulate contamination during sterile filling.",
      icon: Gauge
    },
    {
      title: "Automated Liquid & Powder Lines",
      desc: "High-speed filling and blister packing machinery equipped with electronic check-weighing and vision inspection.",
      icon: Factory
    },
    {
      title: "Advanced In-House HPLC & UV-Vis",
      desc: "Chromatographic and spectrophotometric quantification of active drug substances and purity profiling.",
      icon: Microscope
    },
    {
      title: "Accelerated & Real-Time Stability",
      desc: "ICH-compliant climatic chambers continually monitoring product integrity across varying humidity and thermal zones.",
      icon: FlaskConical
    }
  ];

  return (
    <section className="py-12 lg:py-16 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Manufacturing Excellence & Quality</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Engineered to International Pharmacopeial Standards
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Our state-of-the-art pharmaceutical plant integrates cGMP compliant cleanrooms, automated dosage packaging, and advanced analytical chemistry to guarantee batch-to-batch consistency.
          </p>
        </div>

        {/* Feature Grid with Industrial Photographs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
          
          {/* Left Visual Composite (Cols 6) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-100">
              <div className="relative h-72 sm:h-96 w-full">
                <Image
                  src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1200&q=80"
                  alt="High Speed Pharmaceutical Automated Packaging Line"
                  fill
                  className="object-cover object-center"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
                  Automated Packaging Suites
                </span>
                <h4 className="text-base font-bold mt-0.5">
                  Sterile Parenterals & Powder Blending Divisions
                </h4>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative rounded-xl overflow-hidden h-36 border border-slate-100 shadow-sm">
                <Image
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80"
                  alt="Quality Control Inspector"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/40" />
                <span className="absolute bottom-2 left-2 text-[10px] font-bold text-white bg-slate-950/70 px-2 py-0.5 rounded">
                  In-Process QC
                </span>
              </div>
              <div className="relative rounded-xl overflow-hidden h-36 border border-slate-100 shadow-sm">
                <Image
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80"
                  alt="Analytical Chemistry Testing"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/40" />
                <span className="absolute bottom-2 left-2 text-[10px] font-bold text-white bg-slate-950/70 px-2 py-0.5 rounded">
                  Analytical Lab
                </span>
              </div>
            </div>
          </div>

          {/* Right Content & Pillars (Cols 6) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                Precision Quality Protocols
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                From Quarantine to Finished Release
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                At Eenzee Pharma, quality assurance is an active operational discipline. Every consignment of raw materials undergoes physical verification, identity testing, and chromatographic purity assessment prior to warehouse admittance.
              </p>
            </div>

            {/* 4 Infrastructure Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {facilityPillars.map((p, i) => {
                const Icon = p.icon;
                return (
                  <div key={i} className="p-4 rounded-xl bg-gradient-to-br from-slate-50 to-white border border-slate-100 hover:border-emerald-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                    <div className="flex items-center space-x-2 text-[#1E1B64] font-bold text-sm mb-1.5">
                      <Icon className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{p.title}</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Standards & Certifications Placeholders Notice */}
            <div className="p-4 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-xs text-slate-600 space-y-1.5">
              <div className="flex items-center space-x-2 text-slate-800 font-bold">
                <FileCheck className="w-4 h-4 text-emerald-600" />
                <span>Regulatory & Certification Compliance</span>
              </div>
              <p className="text-[11px] text-slate-500">
                Facility designed under DRAP (Drug Regulatory Authority of Pakistan) guidelines & WHO cGMP practices. Official audited certificates are available upon direct distributor request.
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/manufacturing"
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-[#1E1B64] hover:bg-[#282485] text-white font-bold text-xs transition-colors shadow-md group"
              >
                <span>Read Comprehensive Quality Manual</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
