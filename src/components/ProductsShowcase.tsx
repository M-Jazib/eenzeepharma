'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Bird, 
  Beef, 
  HeartPulse, 
  ArrowRight, 
  ShieldCheck, 
  Eye, 
  Package, 
  Sparkles,
  Layers
} from 'lucide-react';
import { productsData, Product } from '@/data/products';
import ProductModal from './ProductModal';

export default function ProductsShowcase() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const categories = [
    {
      id: 'poultry',
      title: 'Poultry Healthcare',
      badge: 'Veterinary Solutions',
      icon: Bird,
      description:
        'Advanced water-soluble therapeutics, biological feed supplements, respiratory formulations, and biosecurity solutions engineered for commercial broilers, breeders, and layers.',
      image: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=1000&q=80',
      link: '/products/poultry',
      count: '120+ Formulations',
      popular: 'CRD Management & Enteric Support'
    },
    {
      id: 'livestock',
      title: 'Cattle & Livestock',
      badge: 'Bovine & Dairy Science',
      icon: Beef,
      description:
        'Parenteral calcium infusions, sustained-release antimicrobials, rumen metabolic regulators, and broad-spectrum anthelmintics dedicated to dairy herds and sheep/goat livestock.',
      image: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=1000&q=80',
      link: '/products/livestock',
      count: '85+ Formulations',
      popular: 'Milk Fever & Respiratory Therapy'
    },
    {
      id: 'human',
      title: 'Human Healthcare',
      badge: 'Coming Soon • In Pipeline',
      icon: HeartPulse,
      description:
        'Our upcoming strategic expansion into human therapeutics. Formulating essential antibiotics, hospital IV infusions, gastro-resistant tablets, and micronutrients under cGMP guidelines.',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1000&q=80',
      link: '/products/human',
      count: 'Future Expansion',
      popular: 'Under Formulation & Regulatory Pipeline',
      isUpcoming: true
    }
  ];

  // Pick 3 featured products (one from each category) for the preview grid
  const featuredProducts = productsData.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <section className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5 text-emerald-600" />
              <span>Pharmaceutical Portfolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Specialized Healthcare Divisions
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Addressing crucial health requirements across poultry farming, dairy livestock production, and human medical therapeutics with precision-engineered quality.
            </p>
          </div>

          {/* Three Major Category Showcase Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.id}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-premium hover:shadow-premium-hover transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Category Image Header */}
                    <div className="relative h-56 w-full overflow-hidden">
                      <Image
                        src={cat.image}
                        alt={cat.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
                      
                      {/* Floating Badge */}
                      <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#1E1B64] text-xs font-bold flex items-center space-x-1.5 shadow">
                        <Icon className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{cat.badge}</span>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4">
                        <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider block">
                          {cat.count}
                        </span>
                        <h3 className="text-2xl font-bold text-white mt-0.5">
                          {cat.title}
                        </h3>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6 space-y-3">
                      <p className="text-xs text-slate-600 leading-relaxed min-h-[50px]">
                        {cat.description}
                      </p>
                      
                      <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-[11px] text-slate-600 flex items-center justify-between">
                        <span className="font-semibold text-slate-700">Focus Areas:</span>
                        <span className="text-emerald-700 font-medium">{cat.popular}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Action */}
                  <div className="p-6 pt-0">
                    <Link
                      href={cat.link}
                      className={`w-full inline-flex items-center justify-center space-x-2 py-3 rounded-xl font-bold text-xs transition-colors shadow-sm group/btn ${
                        cat.isUpcoming 
                          ? 'bg-amber-600 hover:bg-amber-700 text-white' 
                          : 'bg-slate-900 text-white hover:bg-emerald-600'
                      }`}
                    >
                      <span>{cat.isUpcoming ? `Explore Pipeline (${cat.title})` : `Explore ${cat.title}`}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Featured Formulations Carousel / Grid */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200/90 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4 border-b border-slate-100 pb-5">
              <div>
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                  Featured Formulations
                </span>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">
                  Representative Pharmaceutical Products
                </h3>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#1E1B64] hover:text-emerald-600"
              >
                <span>View Full Product Directory</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Grid of 3 Featured Products */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="rounded-xl border border-slate-200/80 bg-white hover:border-emerald-300 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="relative h-44 w-full rounded-lg overflow-hidden bg-slate-100">
                      <Image
                        src={prod.imageUrl}
                        alt={prod.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-md bg-[#1E1B64]/90 text-white text-[10px] font-bold">
                        {prod.categoryLabel}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                        {prod.therapeuticClass}
                      </span>
                      <h4 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors mt-0.5">
                        {prod.name}
                      </h4>
                      <p className="text-xs text-slate-500 line-clamp-2 mt-1.5">
                        {prod.shortDescription}
                      </p>
                    </div>

                    <div className="text-[11px] text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex items-center space-x-1.5">
                      <Package className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="truncate"><strong>Pack:</strong> {prod.presentation}</span>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedProduct(prod)}
                      className="inline-flex items-center space-x-1 text-xs font-bold text-emerald-700 hover:text-emerald-800"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Details</span>
                    </button>
                    <Link
                      href={`/contact?product=${encodeURIComponent(prod.name)}`}
                      className="text-[11px] font-semibold text-slate-500 hover:text-[#1E1B64]"
                    >
                      Inquire
                    </Link>
                  </div>
                </div>
              ))}
            </div>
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
