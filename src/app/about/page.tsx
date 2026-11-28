import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import CeoMessage from '@/components/CeoMessage';
import MissionVisionValues from '@/components/MissionVisionValues';
import { 
  ShieldCheck, 
  FlaskConical, 
  Award, 
  CheckCircle2, 
  Building2, 
  Microscope, 
  Users, 
  Globe2, 
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import { companyData } from '@/data/company';

export const metadata = {
  title: 'About Us | Eenzee Pharma - Corporate Profile',
  description: 'Learn about Eenzee Pharma, our commitment to quality, research and innovation, and our pharmaceutical expertise across poultry, livestock, and human healthcare.',
};

export default function AboutPage() {
  const pillars = [
    {
      title: 'Our Pharmaceutical Background',
      icon: Building2,
      desc: 'Founded with the core vision of setting a gold standard in therapeutic quality, Eenzee Pharma manufactures and supplies specialized pharmaceutical formulations across Pakistan. We bridge the gap between advanced pharmacology and practical field requirements.'
    },
    {
      title: 'Commitment to Quality',
      icon: ShieldCheck,
      desc: 'Every pharmaceutical product undergoes multi-stage analytical screening. Operating under Current Good Manufacturing Practice (cGMP), our facilities feature validated water-for-injection systems, Class A/B cleanrooms, and stringent environmental monitoring.'
    },
    {
      title: 'Research & Formulation Innovation',
      icon: FlaskConical,
      desc: 'Our pharmaceutical scientists continually optimize oral bioavailability, active ingredient stability, and vehicle palatability for veterinary drinking water applications, ensuring consistent clinical efficacy in real-world conditions.'
    },
    {
      title: 'Multidisciplinary Expertise',
      icon: Users,
      desc: 'Our team comprises licensed veterinary doctors, pharmaceutical chemists, microbiologists, and regulatory experts committed to ethical healthcare delivery and prompt client assistance.'
    }
  ];

  return (
    <>
      <PageHeader
        badge="Corporate Profile"
        title="About Eenzee Pharma"
        subtitle="Dedicated to advancing healthcare and animal vitality through uncompromised formulation standards, scientific innovation, and integrity."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* Main Corporate Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                <span>The Story Behind Our Name</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                &ldquo;{companyData.tagline}&rdquo;
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                <strong className="text-slate-900">{companyData.name}</strong> was established with a singular conviction: that reliable health begins with uncompromised quality. In an industry where therapeutic outcomes dictate agricultural livelihood and human health, our mission is to deliver formulations that veterinarians, farmers, and clinicians can trust with complete certainty.
              </p>
              <p className="text-sm text-slate-500 leading-relaxed">
                From our strategic manufacturing center, we oversee dedicated production suites for sterile injectables, water-soluble veterinary powders, oral suspensions, and solid dosage forms. We combine international pharmacopeial compliance (BP/USP) with in-depth understanding of local disease challenges, such as heat stress in poultry and metabolic imbalances in lactating dairy cattle.
              </p>

              {/* Stats Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
                {companyData.stats.map((stat, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <p className="text-2xl font-extrabold text-[#1E1B64]">{stat.value}</p>
                    <p className="text-[11px] font-semibold text-slate-700 mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Photographic Composite */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-100">
                <div className="relative h-96 w-full">
                  <Image
                    src="https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=1000&q=80"
                    alt="Pharmaceutical Scientists at Work"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#0C1222] text-white mt-4 flex items-center space-x-3 shadow-lg">
                <Globe2 className="w-8 h-8 text-emerald-400 shrink-0" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">Domestic & Export Vision</p>
                  <p className="text-xs text-slate-300">Expanding therapeutic access across all regions and international markets.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4 Pillars Section */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
              Strategic Foundation
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Our Core Operational Pillars
            </h2>
            <p className="text-sm text-slate-600">
              How our manufacturing culture, scientific rigor, and quality assurance principles align to create superior therapeutic outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow">
                  <div className="p-3 rounded-xl bg-emerald-50 text-emerald-700 inline-block mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission, Vision, and Values */}
      <MissionVisionValues />

      {/* CEO Message */}
      <CeoMessage />

      {/* Call to Action Banner */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Interested in Partnering with Eenzee Pharma?
          </h2>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            We collaborate with pharmaceutical distributors, veterinary medicine suppliers, and farm cooperatives throughout the country.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-colors"
            >
              Contact Our Business Team
            </Link>
            <Link
              href="/products"
              className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors"
            >
              Browse Product Catalog
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
