'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import PageHeader from '@/components/PageHeader';
import ProductModal from '@/components/ProductModal';
import { 
  Bird, 
  Beef, 
  HeartPulse, 
  Search, 
  Eye, 
  Package, 
  Layers,
  ArrowRight,
  Filter,
  BookOpen
} from 'lucide-react';
import { productsData, Product } from '@/data/products';

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'poultry' | 'livestock' | 'human'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = productsData.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.therapeuticClass.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.composition.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <PageHeader
        badge="Product Directory"
        title="Pharmaceutical Products & Formulations"
        subtitle="Explore our comprehensive therapeutic solutions formulated for poultry health, cattle & dairy livestock, and human medical care."
        breadcrumbs={[{ label: 'Products' }]}
      />

      {/* Filter & Search Bar Section */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeCategory === 'all'
                    ? 'bg-[#1E1B64] text-white shadow'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                All Divisions ({productsData.length})
              </button>
              <button
                onClick={() => setActiveCategory('poultry')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                  activeCategory === 'poultry'
                    ? 'bg-emerald-600 text-white shadow'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Bird className="w-3.5 h-3.5" />
                <span>Poultry Healthcare</span>
              </button>
              <button
                onClick={() => setActiveCategory('livestock')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                  activeCategory === 'livestock'
                    ? 'bg-emerald-600 text-white shadow'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Beef className="w-3.5 h-3.5" />
                <span>Cattle & Livestock</span>
              </button>
              <button
                onClick={() => setActiveCategory('human')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                  activeCategory === 'human'
                    ? 'bg-amber-600 text-white shadow'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <HeartPulse className="w-3.5 h-3.5" />
                <span>Human Healthcare</span>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-bold uppercase">
                  Coming Soon
                </span>
              </button>
            </div>

            {/* Live Search Input */}
            <div className="relative max-w-xs w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, API, or class..."
                className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-slate-900"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Product Grid Section */}
      <section className="py-16 bg-slate-50 min-h-[500px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center justify-between mb-8">
            <p className="text-xs font-semibold text-slate-500">
              Showing <span className="text-slate-900 font-bold">{filteredProducts.length}</span> pharmaceutical products
            </p>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs text-emerald-700 hover:underline font-medium"
              >
                Clear Search
              </button>
            )}
          </div>

          {activeCategory === 'livestock' ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 space-y-5 max-w-3xl mx-auto shadow-sm">
              <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mx-auto border border-amber-200">
                <Beef className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <span className="text-[11px] font-extrabold uppercase px-3 py-1 rounded-full bg-amber-100 text-amber-900 tracking-wider">
                  Catalog In Preparation & DRAP Registration
                </span>
                <h3 className="text-2xl font-bold text-slate-900 pt-1">
                  Cattle & Livestock Portfolio Coming Soon
                </h3>
                <p className="text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
                  Our comprehensive ruminant healthcare formulations are currently undergoing laboratory stability testing and official catalog compilation. Commercial dairy farms and veterinary institutions can contact our desk directly for batch formulation inquiries.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  href="/contact?subject=Livestock+Inquiry"
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow transition-all"
                >
                  Contact Veterinary Desk
                </Link>
                <button
                  onClick={() => setActiveCategory('poultry')}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-all"
                >
                  View Poultry Medicines
                </button>
              </div>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 p-8 space-y-4">
              <Layers className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-lg font-bold text-slate-800">No matching products found</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Try searching for generic terms like &ldquo;calcium&rdquo;, &ldquo;antibiotic&rdquo;, &ldquo;poultry&rdquo;, or reset your filters.
              </p>
              <button
                onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
                className="px-4 py-2 bg-emerald-600 text-white text-xs font-semibold rounded-lg"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-premium-hover transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    {/* Product Image */}
                    <div 
                      onClick={() => setSelectedProduct(prod)}
                      className="relative h-56 w-full overflow-hidden bg-slate-50 border-b border-slate-100 cursor-pointer"
                    >
                      <Image
                        src={prod.imageUrl}
                        alt={prod.name}
                        fill
                        className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 flex items-center space-x-1.5">
                        <span className={`px-2.5 py-1 rounded-md text-white text-[10px] font-bold backdrop-blur-md ${
                          prod.isComingSoon ? 'bg-amber-600/95' : 'bg-[#1E1B64]/90'
                        }`}>
                          {prod.isComingSoon ? 'Coming Soon • Pipeline' : prod.categoryLabel}
                        </span>
                      </div>
                      {prod.page1Image && (
                        <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-emerald-600/90 backdrop-blur-md text-white text-[10px] font-bold flex items-center space-x-1 shadow-sm">
                          <BookOpen className="w-3 h-3" />
                          <span>3D Brochure</span>
                        </div>
                      )}
                    </div>

                    {/* Product Details */}
                    <div className="px-6 space-y-2">
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                        {prod.therapeuticClass}
                      </span>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                        {prod.name}
                      </h3>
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

                  {/* Card Bottom CTA */}
                  <div className="p-6 pt-4 mt-2 border-t border-slate-100 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedProduct(prod)}
                      className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800"
                    >
                      {prod.page1Image ? <BookOpen className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{prod.page1Image ? '3D Brochure & Specs' : 'View Specifications'}</span>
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
          )}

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
