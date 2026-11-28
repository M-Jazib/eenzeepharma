'use client';

import React from 'react';
import Image from 'next/image';
import { Quote, ShieldCheck, Award } from 'lucide-react';
import { companyData } from '@/data/company';

export default function CeoMessage() {
  return (
    <section className="py-14 lg:py-20 bg-gradient-to-b from-slate-50 via-white to-slate-50 text-slate-900 relative overflow-hidden border-t border-slate-200/80">
      {/* Decorative ambient subtle shapes */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-indigo-50/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-dot-subtle opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Official CEO Portrait with Prestigious Executive Framing (Cols 5) */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Luxury White Shadow Card */}
              <div className="relative rounded-3xl p-3 bg-white shadow-2xl border border-slate-200/90 ring-1 ring-slate-100">
                <div className="relative h-[460px] sm:h-[520px] w-full rounded-2xl overflow-hidden bg-slate-100">
                  <Image
                    src="/ceo.jpg"
                    alt="DR. MUHAMMAD IJAZ ANWAR - Chief Executive, Eenzee Pharma"
                    fill
                    priority
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80" />
                  
                  {/* Floating designation badge inside frame */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl border border-slate-200 shadow-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-base sm:text-lg font-black text-slate-900 tracking-wide">
                          DR. MUHAMMAD IJAZ ANWAR
                        </h4>
                        <p className="text-xs text-emerald-700 font-bold mt-0.5">
                          Chief Executive • Eenzee Pharma
                        </p>
                      </div>
                      <div className="text-[10px] uppercase font-extrabold tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md">
                        Executive Desk
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Quote Icon floating badge */}
              <div className="absolute -top-4 -right-4 p-4 rounded-2xl bg-emerald-600 text-white shadow-xl shadow-emerald-900/20">
                <Quote className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Right Column: CEO Message & Quotation (Cols 7) */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
              <span>Executive Leadership</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              A Message from Our Chief Executive
            </h2>

            {/* Quotation block */}
            <div className="relative pl-6 border-l-4 border-emerald-600 space-y-4 text-slate-700">
              <p className="text-base sm:text-lg italic font-normal leading-relaxed text-slate-800">
                &ldquo;Reflecting on our journey at Eenzee Pharma fills me with profound gratitude. By the grace of Almighty Allah, what began with a clear purpose has grown into a trusted pharmaceutical partner for livestock farmers, poultry producers, and healthcare providers across Pakistan.&rdquo;
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Over the years, we have steadily expanded our veterinary therapeutics, feed additives, and essential antibiotics to every major agricultural and urban center in the country. Our growth has been earned through consistent batch quality, honest relationships, and listening closely to the veterinarians and farmers on the ground.
              </p>

              {/* Prominent Corporate Motto Highlight Card */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50/50 to-emerald-50 border-2 border-emerald-500/40 shadow-sm my-4">
                <p className="text-xs uppercase font-extrabold text-emerald-800 tracking-wider">Our Guiding Principle</p>
                <p className="text-lg sm:text-xl font-black text-[#1E1B64] mt-1 tracking-wide">
                  &ldquo;No compromise on quality at any cost.&rdquo;
                </p>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                As we invest in advanced cGMP facilities and prepare for regional growth, our pledge remains simple: we will continue working with dedication, transparency, and care for every life we touch. In Sha Allah.
              </p>
            </div>

            {/* Signature & Details Footer */}
            <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-base font-extrabold text-slate-900 tracking-wide">
                  DR. MUHAMMAD IJAZ ANWAR
                </p>
                <p className="text-xs text-emerald-700 font-semibold">
                  Chief Executive Officer • Eenzee Pharma
                </p>
              </div>
              
              <div className="inline-flex items-center space-x-2 text-xs font-bold text-slate-700 bg-white px-4 py-2.5 rounded-xl border border-slate-200 shadow-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>No compromise on quality at any cost</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
