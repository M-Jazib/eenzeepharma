'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import PageHeader from '@/components/PageHeader';
import ProductModal from '@/components/ProductModal';
import { 
  Bird, 
  ShieldCheck, 
  Eye, 
  Package, 
  ArrowRight, 
  CheckCircle2, 
  Thermometer, 
  Activity,
  BookOpen
} from 'lucide-react';
import { productsData, Product } from '@/data/products';

export default function PoultryProductsPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const poultryProducts = productsData.filter((p) => p.category === 'poultry');

  return (
    <>
      <PageHeader
        badge="Veterinary Division"
        title="Poultry Healthcare Solutions"
        subtitle="Specialized water-soluble antibiotics, essential vitamins, gut stabilizers, and herbal respiratory formulations engineered for modern commercial broilers, layers, and breeders."
        breadcrumbs={[
          { label: 'Products', href: '/products' },
          { label: 'Poultry Healthcare' }
        ]}
      />

      {/* Division Focus Banner */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                Targeted Avian Therapeutics
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 leading-tight">
                Optimizing Flock Health, FCR & Mortality Control
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Commercial poultry farming in sub-tropical climates requires formulations capable of rapid water solubility, minimal piping sedimentation, and uncompromised bioavailability during peak heat stress. Eenzee Pharma provides veterinarian-trusted interventions for Chronic Respiratory Disease (CRD), Colibacillosis, and enteric infections.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <Activity className="w-4 h-4 text-emerald-600 mb-1" />
                  <p className="text-xs font-bold text-slate-800">Instant Solubility</p>
                  <p className="text-[10px] text-slate-500">Uniform automated water dosing</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 mb-1" />
                  <p className="text-xs font-bold text-slate-800">Biosecurity Safe</p>
                  <p className="text-[10px] text-slate-500">Zero residue when used as directed</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <Thermometer className="w-4 h-4 text-emerald-600 mb-1" />
                  <p className="text-xs font-bold text-slate-800">Heat Stress Guard</p>
                  <p className="text-[10px] text-slate-500">Electrolytes & bio-stabilizers</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl h-64 sm:h-72 w-full">
                <Image
                  src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=1000&q=80"
                  alt="Healthy Poultry Farm"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Listing */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-900">
              Poultry Healthcare Catalog
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Select any formulation to view compositions, indications, and administration dosage guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {poultryProducts.map((prod) => (
              <div
                key={prod.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-premium-hover transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div 
                    onClick={() => setSelectedProduct(prod)}
                    className="relative h-60 w-full overflow-hidden bg-slate-50 border-b border-slate-100 cursor-pointer"
                  >
                    <Image
                      src={prod.imageUrl}
                      alt={prod.name}
                      fill
                      className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#1E1B64]/90 backdrop-blur-md text-white text-[10px] font-bold">
                      {prod.therapeuticClass}
                    </div>
                    {prod.page1Image && (
                      <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-emerald-600/90 backdrop-blur-md text-white text-[10px] font-bold flex items-center space-x-1 shadow-sm">
                        <BookOpen className="w-3 h-3" />
                        <span>3D Brochure</span>
                      </div>
                    )}
                  </div>

                  <div className="px-6 space-y-2">
                    <h4 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {prod.name}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {prod.shortDescription}
                    </p>

                    <div className="pt-2">
                      <div className="text-[11px] text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100 flex items-center space-x-1.5">
                        <Package className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate"><strong>Pack:</strong> {prod.presentation}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-4 mt-2 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedProduct(prod)}
                    className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Open 3D Brochure</span>
                  </button>
                  <Link
                    href={`/contact?product=${encodeURIComponent(prod.name)}`}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-emerald-600 text-white transition-colors"
                  >
                    Inquire
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
