import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { 
  Factory, 
  ShieldCheck, 
  FlaskConical, 
  Truck, 
  Stethoscope, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { servicesData } from '@/data/services';

export const metadata = {
  title: 'Our Services & Capabilities | Eenzee Pharma',
  description: 'Explore Eenzee Pharma services: cGMP pharmaceutical manufacturing, quality assurance & analytical testing, R&D, distribution, and veterinary technical support.',
};

const iconMap: Record<string, React.ElementType> = {
  Factory,
  ShieldCheck,
  FlaskConical,
  Truck,
  Stethoscope
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        badge="Services & Capabilities"
        title="Comprehensive Pharmaceutical Solutions"
        subtitle="From modern cGMP manufacturing and rigorous analytical assays to national cold-chain logistics and veterinary on-farm technical advisory."
        breadcrumbs={[{ label: 'Services' }]}
      />

      {/* Services List Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {servicesData.map((service, index) => {
            const Icon = iconMap[service.iconName] || Factory;
            const isEven = index % 2 === 1;

            return (
              <div
                key={service.id}
                id={service.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                  isEven ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Visual Image Banner */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : ''}`}>
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-100 group">
                    <div className="relative h-80 sm:h-96 w-full">
                      <Image
                        src={service.imageUrl}
                        alt={service.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 p-3 rounded-xl bg-white/95 backdrop-blur-md text-[#1E1B64] shadow-lg flex items-center space-x-2">
                      <Icon className="w-5 h-5 text-emerald-600" />
                      <span className="text-xs font-bold">{service.title}</span>
                    </div>
                  </div>
                </div>

                {/* Service Narrative & Technical Capabilities */}
                <div className={`lg:col-span-6 space-y-6 ${isEven ? 'lg:order-1' : ''}`}>
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                    <span>Capability {index + 1} of {servicesData.length}</span>
                  </div>

                  <h2 className="text-3xl font-extrabold text-slate-900 leading-tight">
                    {service.title}
                  </h2>

                  <p className="text-base text-slate-600 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="space-y-3 pt-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Technical Capabilities & Standards:
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {service.capabilities.map((cap, cIdx) => (
                        <div
                          key={cIdx}
                          className="flex items-start space-x-2 p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs text-slate-700"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/contact?subject=${encodeURIComponent(`Service Inquiry: ${service.title}`)}`}
                      className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-[#1E1B64] hover:bg-[#282485] text-white font-bold text-xs shadow transition-colors group"
                    >
                      <span>Inquire About {service.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contract & Toll Manufacturing Callout */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="p-3.5 rounded-full bg-emerald-100 text-emerald-800 inline-block">
            <Factory className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900">
            Partner With Us for Contract or Toll Manufacturing
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Looking to manufacture custom formulations, private label veterinary pharmaceuticals, or scale existing solid/liquid dosage forms? Eenzee Pharma offers flexible capacity, validated cleanroom suites, and comprehensive regulatory documentation.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact?subject=Toll+Manufacturing"
              className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-colors"
            >
              Discuss Manufacturing Partnership
            </Link>
            <Link
              href="/manufacturing"
              className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors"
            >
              View Plant Specifications
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
