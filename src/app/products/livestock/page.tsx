'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import PageHeader from '@/components/PageHeader';
import { 
  Beef, 
  ShieldCheck, 
  Package, 
  ArrowRight, 
  CheckCircle2, 
  Droplet, 
  HeartHandshake,
  Clock,
  Sparkles,
  PhoneCall,
  Mail,
  FileText
} from 'lucide-react';

export default function LivestockProductsPage() {
  const plannedCategories = [
    {
      title: "Sterile Large-Volume Parenterals (LVP)",
      desc: "Intravenous calcium borogluconate, dextrose, and electrolyte balance infusions for acute hypocalcaemia (Milk Fever) and downer cow management.",
      status: "In DRAP Batch Registration"
    },
    {
      title: "Long-Acting Injectable Antibiotics",
      desc: "Sustained-release oxytetracyclines and broad-spectrum macrolides providing 72-hour sustained blood levels for bovine respiratory disease and shipping fever.",
      status: "Stability Testing Phase"
    },
    {
      title: "Targeted Endectocides & Antiparasitics",
      desc: "Dual-spectrum flukicides and injectable ivermectin formulations for complete roundworm, liver fluke, and external ectoparasite clearance.",
      status: "Dossier Formulation"
    },
    {
      title: "Rumen Ecological Buffers & Boluses",
      desc: "Live yeast cultures, buffering salts, and microbial stimulants engineered to reverse subacute ruminal acidosis (SARA) and restore peak lactation.",
      status: "Quality Validation"
    }
  ];

  return (
    <>
      <PageHeader
        badge="Livestock & Dairy Division"
        title="Cattle & Livestock Healthcare"
        subtitle="Dedicated therapeutics for progressive dairy herds, feedlot cattle, and small ruminants — engineered under cGMP pharmacopeial standards."
        breadcrumbs={[
          { label: 'Products', href: '/products' },
          { label: 'Cattle & Livestock' }
        ]}
      />

      {/* Division Focus Banner */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                Bovine & Ruminant Therapeutics
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                Empowering High-Yielding Dairy Farms & Livestock Health
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Pakistan&apos;s dairy and cattle sectors require uncompromising therapeutic efficacy to safeguard animal welfare and farm profitability. Eenzee Pharma is actively expanding its dedicated ruminant division, adhering to rigorous current Good Manufacturing Practice (cGMP) standards.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <Droplet className="w-5 h-5 text-emerald-600 mb-1" />
                  <p className="text-xs font-bold text-slate-800">Sterile Infusions</p>
                  <p className="text-[10px] text-slate-500">Zero pyrogen intravenous solutions</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 mb-1" />
                  <p className="text-xs font-bold text-slate-800">72-Hour Sustained Action</p>
                  <p className="text-[10px] text-slate-500">Minimizes animal handling stress</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <HeartHandshake className="w-5 h-5 text-emerald-600 mb-1" />
                  <p className="text-xs font-bold text-slate-800">Veterinary Support</p>
                  <p className="text-[10px] text-slate-500">Direct technical guidance for herds</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl h-72 sm:h-80 w-full border border-slate-100">
                <Image
                  src="https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=1000&q=80"
                  alt="Dairy Cattle Herd"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-white/95 backdrop-blur-md shadow-lg border border-slate-200">
                  <div className="flex items-center space-x-2 text-xs font-bold text-slate-900">
                    <Beef className="w-4 h-4 text-emerald-600" />
                    <span>Commercial Dairy & Beef Production Solutions</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official Catalog Status Notice & Institutional Inquiry Desk */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Main Status Header Card */}
          <div className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200 shadow-xl relative overflow-hidden mb-12">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold uppercase tracking-wider">
                <Clock className="w-3.5 h-3.5 text-amber-600" />
                <span>Catalog Under Batch Compilation & Registration</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Official Livestock Product Portfolio Coming Soon
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Our comprehensive cattle, buffalo, and small ruminant therapeutic lines are currently undergoing final batch registration, stability screening, and commercial packaging validation. We ensure that every formulation meets verified British and United States Pharmacopeial (BP/USP) specifications prior to public release.
              </p>
            </div>

            {/* Planned Therapeutic Categories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 pt-8 border-t border-slate-100">
              {plannedCategories.map((item, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Institutional Direct Inquiry Desk Banner */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#0C1222] via-[#1E1B64] to-[#0C1222] text-white shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                <FileText className="w-3.5 h-3.5" />
                <span>Direct Institutional Inquiries</span>
              </div>
              <h3 className="text-2xl font-bold text-white">
                Require Custom Formulations or Early Batch Allocation?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                If you represent a commercial dairy corporation, feedlot enterprise, or wholesale veterinary distributor, our veterinary pharmaceutical desk is open for direct technical consultations and tailored batch procurement.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/contact?subject=Livestock+Portfolio+Inquiry"
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-lg shadow-emerald-950/40 hover:scale-105"
              >
                Contact Veterinary Desk
              </Link>
              <Link
                href="/products/poultry"
                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-all border border-white/20"
              >
                Browse Poultry Formulations
              </Link>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
