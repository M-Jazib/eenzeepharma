import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { 
  Factory, 
  ShieldCheck, 
  Microscope, 
  FlaskConical, 
  CheckCircle2, 
  ArrowRight, 
  Gauge, 
  Waves, 
  FileCheck,
  Building,
  Sparkles
} from 'lucide-react';
import { companyData } from '@/data/company';

export const metadata = {
  title: 'Manufacturing & Quality Assurance | Eenzee Pharma',
  description: 'Discover Eenzee Pharma manufacturing complex, cGMP cleanrooms, advanced analytical laboratories, quality assurance protocols, and pharmacopeial standards.',
};

export default function ManufacturingPage() {
  const processSteps = [
    {
      step: '01',
      title: 'Quarantine & Raw Material Assay',
      desc: 'All active pharmaceutical ingredients (APIs) and excipients are quarantined on arrival. Samples are tested via HPLC, FTIR, and microbial screening before release.'
    },
    {
      step: '02',
      title: 'Precision Dispensing & Cleanroom Transfer',
      desc: 'Dispensing under laminar airflow booths with calibrated micro-balances to guarantee stoichiometric precision and prevent cross-contamination.'
    },
    {
      step: '03',
      title: 'Formulation, Blending & Sterile Filling',
      desc: 'Class 100 sterile filling suites for parenterals, high-shear blenders for water-soluble powders, and automated rotary tablet compression lines.'
    },
    {
      step: '04',
      title: 'In-Process Quality Controls (IPQC)',
      desc: 'Continuous hourly testing of tablet hardness, friability, disintegration, fill volumes, particulate counts, and seal integrity during production.'
    },
    {
      step: '05',
      title: 'Finished Batch Testing & CoA Release',
      desc: 'Finished packaged batches undergo complete chemical assay, sterility verification, and endotoxin testing before the Quality Assurance Head signs the Certificate of Analysis.'
    }
  ];

  return (
    <>
      <PageHeader
        badge="Quality & Infrastructure"
        title="Manufacturing Facilities & Quality Control"
        subtitle="Inside our modern pharmaceutical production complex: cGMP cleanroom engineering, validated analytical laboratories, and strict pharmacopeial compliance."
        breadcrumbs={[{ label: 'Manufacturing & Quality' }]}
      />

      {/* Facility Highlights Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                Industrial Architecture
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                Built to Prevent Contamination and Ensure Precision
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                At <strong className="text-slate-900">{companyData.name}</strong>, our manufacturing facility is designed from the ground up to fulfill WHO Good Manufacturing Practices (cGMP) and DRAP regulatory frameworks.
              </p>
              <p className="text-sm text-slate-500 leading-relaxed">
                Our plant incorporates dedicated, isolated air-handling units (AHUs) with HEPA filtration providing 20+ air changes per hour. Positive pressure cascading ensures no ambient air penetrates sterile formulation rooms.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <Waves className="w-5 h-5 text-emerald-600 mb-2" />
                  <h4 className="text-sm font-bold text-slate-900">Purified WFI Loop</h4>
                  <p className="text-xs text-slate-500 mt-1">Multi-stage reverse osmosis and continuous deionization for pharmaceutical injection water.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <Gauge className="w-5 h-5 text-emerald-600 mb-2" />
                  <h4 className="text-sm font-bold text-slate-900">HVAC Automation</h4>
                  <p className="text-xs text-slate-500 mt-1">Constant digital monitoring of temperature, relative humidity, and differential air pressure.</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl h-80 sm:h-96 w-full border border-slate-100">
                <Image
                  src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1200&q=80"
                  alt="Modern Pharmaceutical Plant"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4 rounded-xl bg-[#0C1222] text-white flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Sterile Suites</p>
                  <p className="text-xs text-slate-300">Grade A laminar air flow stations for parenterals</p>
                </div>
                <span className="text-[11px] font-semibold bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 px-3 py-1 rounded-full">
                  cGMP Verified
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Production Flow Steps */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
              Batch Traceability
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Our 5-Stage Quality & Production Protocol
            </h2>
            <p className="text-sm text-slate-600">
              From raw material quarantine to finished product release, each step is strictly audited.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {processSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="text-3xl font-black text-emerald-600/40 block mb-3">
                    {step.step}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 mb-2">
                    {step.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center space-x-1 text-[11px] font-semibold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Validated Step</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Analytical Laboratory Deep Dive */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl h-80 sm:h-96 w-full border border-slate-100">
                <Image
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80"
                  alt="Analytical Chemistry Testing"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                Analytical Chemistry Laboratory
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 leading-tight">
                State-of-the-Art In-House Testing Equipment
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our in-house analytical laboratories are staffed by qualified analytical chemists and microbiologists. We do not rely on external estimates: every batch is tested using calibrated instruments:
              </p>

              <ul className="space-y-3 text-xs text-slate-700">
                <li className="flex items-start space-x-2.5 p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <Microscope className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900">High-Performance Liquid Chromatography (HPLC):</strong>
                    <span className="text-slate-500 block">Ensuring active ingredient potency, uniformity of dosage units, and identification of degradation products.</span>
                  </div>
                </li>
                <li className="flex items-start space-x-2.5 p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <FlaskConical className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900">UV-Vis Spectrophotometry & FTIR Spectroscopy:</strong>
                    <span className="text-slate-500 block">Immediate raw material fingerprinting and quantitative assay analysis according to USP/BP monographs.</span>
                  </div>
                </li>
                <li className="flex items-start space-x-2.5 p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900">Microbiological Testing & Pyrogen Assay:</strong>
                    <span className="text-slate-500 block">Total viable aerobic count, pathogen screening (E. coli, Salmonella, Pseudomonas), and bacterial endotoxin testing (LAL).</span>
                  </div>
                </li>
              </ul>

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow transition-colors"
                >
                  <span>Request Certificate of Analysis (CoA) Sample</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Quality Manual & Certifications Placeholder */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <FileCheck className="w-10 h-10 text-emerald-400 mx-auto" />
          <h3 className="text-2xl font-bold">Regulatory Auditing & Certifications</h3>
          <p className="text-xs text-slate-300 max-w-xl mx-auto leading-relaxed">
            Eenzee Pharma operates under Drug Regulatory Authority of Pakistan (DRAP) statutory manufacturing permissions. Comprehensive batch manufacturing records (BMR) and validation dossiers are maintained for regulatory review.
          </p>
          <div className="pt-2 text-[11px] text-emerald-300 font-semibold tracking-wider uppercase">
            {companyData.tagline}
          </div>
        </div>
      </section>
    </>
  );
}
