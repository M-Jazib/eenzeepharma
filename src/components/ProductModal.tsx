'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  X, 
  ShieldCheck, 
  Package, 
  CheckCircle2, 
  Thermometer, 
  Send,
  BookOpen,
  FileText,
  ChevronRight,
  ChevronLeft,
  Download,
  Maximize2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Columns
} from 'lucide-react';
import { Product } from '@/data/products';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const [currentPage, setCurrentPage] = useState<1 | 2>(1);
  const [activeTab, setActiveTab] = useState<'flipbook' | 'specs'>('flipbook');
  const [spreadMode, setSpreadMode] = useState(false);
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const scrollCooldown = useRef(false);
  const touchStartX = useRef(0);

  // Reset when product changes
  useEffect(() => {
    setCurrentPage(1);
    setIsAnimating(false);
    setZoomScale(1);
    setSpreadMode(false);
    setLightboxImg(null);
    if (product?.page1Image) {
      setActiveTab('flipbook');
    } else {
      setActiveTab('specs');
    }
  }, [product]);

  // Lock body scroll
  useEffect(() => {
    if (product) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [product]);

  if (!product) return null;

  const hasPages = Boolean(product.page1Image && product.page2Image);

  const flipPage = (targetPage: 1 | 2) => {
    if (isAnimating || targetPage === currentPage) return;
    setIsAnimating(true);
    setCurrentPage(targetPage);
    setTimeout(() => {
      setIsAnimating(false);
    }, 600);
  };

  const toggleFlip = () => {
    flipPage(currentPage === 1 ? 2 : 1);
  };

  // Wheel flip for desktop (only when not zoomed in)
  const handleWheel = (e: React.WheelEvent) => {
    if (spreadMode || !hasPages || scrollCooldown.current || zoomScale > 1.05) return;
    
    if (e.deltaY > 35 && currentPage === 1) {
      scrollCooldown.current = true;
      flipPage(2);
      setTimeout(() => { scrollCooldown.current = false; }, 700);
    } else if (e.deltaY < -35 && currentPage === 2) {
      scrollCooldown.current = true;
      flipPage(1);
      setTimeout(() => { scrollCooldown.current = false; }, 700);
    }
  };

  // Mobile Touch Swipe Handling
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!hasPages || zoomScale > 1.05) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 50 && currentPage === 1) {
      flipPage(2);
    } else if (diff < -50 && currentPage === 2) {
      flipPage(1);
    }
  };

  const zoomIn = () => setZoomScale((prev) => Math.min(prev + 0.3, 2.2));
  const zoomOut = () => setZoomScale((prev) => Math.max(prev - 0.3, 0.85));
  const resetZoom = () => setZoomScale(1);

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center sm:p-3 md:p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200 select-none overflow-hidden"
      onClick={onClose}
    >
      <div 
        className="bg-white sm:rounded-3xl w-full max-w-6xl h-full sm:h-[95vh] flex flex-col shadow-2xl border-0 sm:border border-slate-200/90 relative animate-in zoom-in-95 duration-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar - Optimized for Mobile & Desktop */}
        <div className="bg-gradient-to-r from-[#0d1322] via-[#161c30] to-[#0d1322] text-white px-3 sm:px-6 py-2.5 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
            <div className="p-1 sm:p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 shrink-0">
              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center space-x-1.5">
                <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 border border-emerald-500/30 px-1.5 py-0.2 rounded">
                  {product.categoryLabel}
                </span>
                {product.packSize && (
                  <span className="hidden sm:inline-block text-[10px] uppercase font-bold text-slate-300 bg-slate-800/80 px-2 py-0.5 rounded">
                    Pack: {product.packSize}
                  </span>
                )}
              </div>
              <h3 className="text-xs sm:text-base md:text-lg font-black text-white truncate mt-0.5 tracking-tight">
                {product.name}
              </h3>
            </div>
          </div>

          <div className="flex items-center space-x-1.5 sm:space-x-3 shrink-0">
            {product.pdfUrl && (
              <a
                href={product.pdfUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] sm:text-xs font-bold transition-all shadow-sm"
                title="Download Official 2-Page Product PDF"
              >
                <Download className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>PDF</span>
              </a>
            )}

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Switcher & Interactive Controls */}
        <div className="bg-slate-50 px-3 sm:px-6 py-2 border-b border-slate-200 flex items-center justify-between gap-2 text-xs shrink-0">
          {/* Tabs */}
          <div className="flex items-center space-x-1 bg-slate-200/80 p-0.5 rounded-lg">
            {hasPages && (
              <button
                onClick={() => setActiveTab('flipbook')}
                className={`px-2.5 sm:px-3 py-1 rounded-md font-bold text-[11px] sm:text-xs transition-all flex items-center space-x-1 ${
                  activeTab === 'flipbook'
                    ? 'bg-white text-[#1E1B64] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                <span>Brochure</span>
              </button>
            )}
            <button
              onClick={() => setActiveTab('specs')}
              className={`px-2.5 sm:px-3 py-1 rounded-md font-bold text-[11px] sm:text-xs transition-all flex items-center space-x-1 ${
                activeTab === 'specs'
                  ? 'bg-white text-[#1E1B64] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-indigo-600" />
              <span>Specs & Dosage</span>
            </button>
          </div>

          {/* Controls in Flipbook Tab */}
          {activeTab === 'flipbook' && hasPages && (
            <div className="flex items-center space-x-1.5 sm:space-x-2">
              {/* Zoom Controls */}
              <div className="flex items-center space-x-0.5 sm:space-x-1 bg-white border border-slate-300 rounded-lg p-0.5 shadow-sm">
                <button
                  onClick={zoomOut}
                  disabled={zoomScale <= 0.85}
                  className="p-1 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded disabled:opacity-30"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </button>
                <span className="text-[10px] font-bold text-slate-700 px-1 min-w-[32px] text-center">
                  {Math.round(zoomScale * 100)}%
                </span>
                <button
                  onClick={zoomIn}
                  disabled={zoomScale >= 2.2}
                  className="p-1 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded disabled:opacity-30"
                  title="Zoom In (Bara Karein)"
                >
                  <ZoomIn className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </button>
                {zoomScale !== 1 && (
                  <button
                    onClick={resetZoom}
                    className="text-[10px] text-emerald-700 font-bold px-1 border-l border-slate-200"
                    title="Fit to Screen"
                  >
                    Fit
                  </button>
                )}
              </div>

              {/* 2-Page Spread for Tablets/Desktop */}
              <button
                onClick={() => setSpreadMode(!spreadMode)}
                className={`hidden md:inline-flex items-center space-x-1 px-2.5 py-1 rounded-md border text-xs font-semibold transition-all ${
                  spreadMode 
                    ? 'bg-[#1E1B64] text-white border-[#1E1B64]' 
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
                title="Toggle between Single Flip and 2-Page Open Spread"
              >
                <Columns className="w-3 h-3" />
                <span>{spreadMode ? 'Single Flip' : '2-Page Open'}</span>
              </button>
            </div>
          )}
        </div>

        {/* Modal Main Area */}
        <div 
          className="flex-1 overflow-auto bg-slate-100/80 p-2 sm:p-4 flex flex-col items-center justify-between min-h-0"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* TAB 1: BROCHURE (Mobile Responsive + 3D Desktop Flip) */}
          {activeTab === 'flipbook' && hasPages && (
            <div className="w-full h-full flex flex-col items-center justify-between min-h-0">
              
              {/* Mobile Page Segment Selector (Visible on Mobile) */}
              <div className="flex sm:hidden w-full max-w-xs items-center justify-between bg-white rounded-xl p-1 border border-slate-200 shadow-sm mb-2 shrink-0">
                <button
                  onClick={() => flipPage(1)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    currentPage === 1 
                      ? 'bg-emerald-600 text-white shadow-sm' 
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Page 1 (Flyer)
                </button>
                <button
                  onClick={() => flipPage(2)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    currentPage === 2 
                      ? 'bg-[#1E1B64] text-white shadow-sm' 
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Page 2 (Specs)
                </button>
              </div>

              {/* SPREAD MODE (2 Pages Side-by-Side on Desktop) */}
              {spreadMode ? (
                <div className="w-full h-full grid grid-cols-1 md:grid-cols-2 gap-3 bg-white p-3 rounded-xl shadow-lg border border-slate-200 overflow-auto min-h-0">
                  <div className="flex flex-col h-full min-h-[480px]">
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 pb-1 border-b mb-1">
                      <span>PAGE 1: PRODUCT FLYER</span>
                      <button 
                        onClick={() => setLightboxImg(product.page1Image!)}
                        className="text-emerald-600 hover:text-emerald-700 flex items-center space-x-1"
                      >
                        <Maximize2 className="w-3 h-3" />
                        <span>Enlarge</span>
                      </button>
                    </div>
                    <div 
                      className="relative flex-1 w-full rounded-lg overflow-hidden border border-slate-200 bg-white cursor-zoom-in"
                      onClick={() => setLightboxImg(product.page1Image!)}
                    >
                      <Image
                        src={product.page1Image!}
                        alt={`${product.name} - Page 1`}
                        fill
                        className="object-contain"
                        priority
                      />
                    </div>
                  </div>

                  <div className="flex flex-col h-full min-h-[480px]">
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 pb-1 border-b mb-1">
                      <span>PAGE 2: CLINICAL LEAFLET</span>
                      <button 
                        onClick={() => setLightboxImg(product.page2Image!)}
                        className="text-emerald-600 hover:text-emerald-700 flex items-center space-x-1"
                      >
                        <Maximize2 className="w-3 h-3" />
                        <span>Enlarge</span>
                      </button>
                    </div>
                    <div 
                      className="relative flex-1 w-full rounded-lg overflow-hidden border border-slate-200 bg-white cursor-zoom-in"
                      onClick={() => setLightboxImg(product.page2Image!)}
                    >
                      <Image
                        src={product.page2Image!}
                        alt={`${product.name} - Page 2`}
                        fill
                        className="object-contain"
                        priority
                      />
                    </div>
                  </div>
                </div>
              ) : (
                /* MAIN BROCHURE CONTAINER (Mobile Responsive & 3D Desktop Flip) */
                <div 
                  onWheel={handleWheel}
                  className="w-full flex-1 flex flex-col items-center justify-center min-h-0 relative overflow-auto"
                >
                  {/* Aspect Ratio Container (Fits screen smoothly on both mobile & desktop) */}
                  <div 
                    className="relative max-h-[70vh] sm:max-h-[78vh] w-full max-w-[95vw] sm:max-w-none h-full aspect-[1224/1584] select-none transition-transform duration-200"
                    style={{ 
                      perspective: '2200px',
                      transform: `scale(${zoomScale})`,
                      transformOrigin: 'center center'
                    }}
                  >
                    {/* Soft Shadow */}
                    <div className="absolute -bottom-3 left-4 right-4 h-6 bg-black/15 blur-lg rounded-full pointer-events-none" />

                    {/* The 3D Flipping Card */}
                    <div 
                      onClick={toggleFlip}
                      className="relative w-full h-full rounded-xl sm:rounded-2xl cursor-pointer group bg-white shadow-[0_15px_35px_rgba(0,0,0,0.15)] border border-slate-200/90"
                      style={{
                        transformStyle: 'preserve-3d',
                        transformOrigin: 'center center',
                        transition: 'transform 0.65s cubic-bezier(0.4, 0.0, 0.2, 1)',
                        transform: currentPage === 2 ? 'rotateY(180deg)' : 'rotateY(0deg)'
                      }}
                    >
                      {/* --- FRONT SIDE: PAGE 1 (High-Res 2448x3168 Image) --- */}
                      <div 
                        className="absolute inset-0 w-full h-full bg-white rounded-xl sm:rounded-2xl overflow-hidden flex flex-col justify-between"
                        style={{ backfaceVisibility: 'hidden' }}
                      >
                        {/* Page Turn Pill */}
                        <div className="absolute top-2.5 right-2.5 z-30 bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-lg flex items-center space-x-1.5 transition-transform group-hover:scale-105">
                          <span>Click to Turn</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </div>

                        {/* Page 1 Ultra Sharp Retina Image */}
                        <div className="relative w-full h-full">
                          <Image
                            src={product.page1Image!}
                            alt={`${product.name} - Page 1`}
                            fill
                            className="object-contain p-1 sm:p-2"
                            priority
                          />
                        </div>
                      </div>

                      {/* --- BACK SIDE: PAGE 2 (High-Res 2448x3168 Image) --- */}
                      <div 
                        className="absolute inset-0 w-full h-full bg-white rounded-xl sm:rounded-2xl overflow-hidden flex flex-col justify-between"
                        style={{ 
                          backfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)'
                        }}
                      >
                        {/* Page Turn Back Pill */}
                        <div className="absolute top-2.5 left-2.5 z-30 bg-[#1E1B64] hover:bg-[#282485] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-lg flex items-center space-x-1.5 transition-transform group-hover:scale-105">
                          <ChevronLeft className="w-3.5 h-3.5" />
                          <span>Flip to Page 1</span>
                        </div>

                        {/* Page 2 Ultra Sharp Retina Image */}
                        <div className="relative w-full h-full">
                          <Image
                            src={product.page2Image!}
                            alt={`${product.name} - Page 2`}
                            fill
                            className="object-contain p-1 sm:p-2"
                            priority
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Navigation Toolbar */}
                  <div className="w-full max-w-md flex items-center justify-between mt-2 px-3 shrink-0">
                    <button
                      onClick={() => flipPage(1)}
                      disabled={currentPage === 1 || isAnimating}
                      className={`inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        currentPage === 1 
                          ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                          : 'bg-white hover:bg-[#1E1B64] hover:text-white text-slate-800 shadow-sm border border-slate-200'
                      }`}
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>Page 1</span>
                    </button>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={toggleFlip}
                        className="px-3.5 py-1.5 rounded-full bg-slate-900 hover:bg-emerald-600 text-white text-xs font-bold shadow transition-colors flex items-center space-x-1.5"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Flip ({currentPage === 1 ? 'Go to Page 2' : 'Back to Page 1'})</span>
                      </button>

                      <button
                        onClick={() => setLightboxImg(currentPage === 1 ? product.page1Image! : product.page2Image!)}
                        className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 shadow-sm transition-colors text-xs font-bold flex items-center space-x-1"
                        title="Fullscreen Zoom"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="hidden sm:inline">Zoom</span>
                      </button>
                    </div>

                    <button
                      onClick={() => flipPage(2)}
                      disabled={currentPage === 2 || isAnimating}
                      className={`inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        currentPage === 2 
                          ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                          : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                      }`}
                    >
                      <span>Page 2</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: TECHNICAL SPECIFICATIONS & FORMULATION */}
          {(activeTab === 'specs' || !hasPages) && (
            <div className="w-full space-y-4 bg-white p-4 sm:p-7 rounded-2xl shadow-sm border border-slate-200 overflow-y-auto">
              {product.isComingSoon && (
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between text-xs text-amber-800">
                  <div className="flex items-center space-x-2 font-bold">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                    <span>Future Division Expansion — In Formulation Pipeline</span>
                  </div>
                  <span className="text-[10px] uppercase font-extrabold bg-amber-200 text-amber-900 px-2 py-0.5 rounded">
                    Coming Soon
                  </span>
                </div>
              )}

              {/* Main Specs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                <div className="sm:col-span-5 relative h-56 sm:h-72 w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-inner">
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-contain p-2"
                  />
                </div>
                
                <div className="sm:col-span-7 space-y-3">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Therapeutic Classification
                    </span>
                    <p className="text-base sm:text-xl font-black text-[#1E1B64]">
                      {product.therapeuticClass}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      Active Composition / Formulation:
                    </span>
                    <p className="text-xs sm:text-sm text-slate-900 font-bold mt-1 leading-relaxed">
                      {product.composition}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-emerald-50/80 border border-emerald-200 flex items-center space-x-2">
                      <Package className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 shrink-0" />
                      <div>
                        <span className="text-[10px] text-slate-500 uppercase font-bold block">Presentation / Pack</span>
                        <span className="font-extrabold text-slate-900 text-xs sm:text-sm">{product.presentation}</span>
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-indigo-50/80 border border-indigo-200 flex items-center space-x-2">
                      <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-600 shrink-0" />
                      <div>
                        <span className="text-[10px] text-slate-500 uppercase font-bold block">Quality Standard</span>
                        <span className="font-extrabold text-slate-900 text-xs sm:text-sm">cGMP Pharmacopeial</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Indications */}
              {product.indications && product.indications.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Target Indications & Therapeutic Applications
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {product.indications.map((ind, i) => (
                      <div key={i} className="flex items-start space-x-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-800 font-semibold">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{ind}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Administration & Storage */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-100 space-y-1">
                  <span className="font-extrabold text-[#1E1B64] block text-xs sm:text-sm">
                    Dosage & Administration Guidelines:
                  </span>
                  <p className="text-slate-800 leading-relaxed font-medium">
                    {product.administration}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-100 space-y-1">
                  <div className="flex items-center space-x-1.5 font-extrabold text-emerald-950 text-xs sm:text-sm">
                    <Thermometer className="w-4 h-4 text-emerald-700" />
                    <span>Precautions & Storage:</span>
                  </div>
                  <p className="text-slate-800 leading-relaxed font-medium">
                    {product.storage}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Footer Actions */}
        <div className="px-3 sm:px-6 py-2 bg-white border-t border-slate-200 flex items-center justify-between gap-2 text-xs shrink-0">
          <div className="hidden sm:flex items-center space-x-2 text-slate-500 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Batch Quality Tested • DRAP & cGMP</span>
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              Close
            </button>

            <Link
              href={`/contact?product=${encodeURIComponent(product.name)}`}
              onClick={onClose}
              className="inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold transition-all shadow-sm"
            >
              <Send className="w-3 h-3" />
              <span>Inquire Batch</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Lightbox / Zoom Modal for Leaflet Image */}
      {lightboxImg && (
        <div 
          className="fixed inset-0 z-60 bg-black/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 animate-in fade-in"
          onClick={() => setLightboxImg(null)}
        >
          <div className="relative max-w-5xl max-h-[96vh] w-full h-full flex flex-col items-center justify-center">
            <button
              onClick={() => setLightboxImg(null)}
              className="absolute top-3 right-3 z-50 p-2 sm:p-2.5 bg-white/20 hover:bg-white/40 text-white rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="relative w-full h-[90vh]">
              <Image
                src={lightboxImg}
                alt="Enlarged Ultra-Sharp Leaflet"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
