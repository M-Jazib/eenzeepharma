'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ArrowRight, 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  ExternalLink,
  Linkedin,
  Facebook,
  Twitter,
  Instagram,
  FileText
} from 'lucide-react';
import { companyData } from '@/data/company';

export default function Footer() {
  const [emailSubscribed, setEmailSubscribed] = useState(false);
  const [subEmail, setSubEmail] = useState('');
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (subEmail.trim()) {
      setEmailSubscribed(true);
      setSubEmail('');
      setTimeout(() => setEmailSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-[#090E1A] text-slate-300 pt-16 pb-12 border-t border-slate-800 relative overflow-hidden">
      {/* Decorative ambient gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-950/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-950/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Highlights Banner */}
        <div className="pb-12 mb-12 border-b border-slate-800/80 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center space-x-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">cGMP & WHO Standards</h4>
              <p className="text-xs text-slate-400 mt-0.5">Strict pharmacopeial quality and batch verification</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="p-3 rounded-lg bg-indigo-500/10 text-indigo-400 shrink-0">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">The Name of Quality</h4>
              <p className="text-xs text-slate-400 mt-0.5">Poultry, livestock and human healthcare formulations</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="p-3 rounded-lg bg-teal-500/10 text-teal-400 shrink-0">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Nationwide Cold-Chain</h4>
              <p className="text-xs text-slate-400 mt-0.5">Preserved therapeutic potency across distribution routes</p>
            </div>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12">
          {/* Column 1: Company Profile & Logo */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="inline-block group">
              <div className="relative h-14 w-56 transition-transform group-hover:scale-[1.02]">
                <Image
                  src="/logo-white.png"
                  alt="Eenzee Pharma Logo"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>
            
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Eenzee Pharma is dedicated to advancing life and productivity through high-grade pharmaceuticals. Formulating science-backed medicines for poultry, livestock herds, and human healthcare with unwavering precision.
            </p>

            <div className="pt-2 text-xs text-emerald-400 font-semibold tracking-wide flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>&ldquo;{companyData.tagline.replace(/\.$/, '')}&rdquo;</span>
            </div>

            {/* Newsletter / Bulletin */}
            <div className="pt-2">
              <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Subscribe for Corporate Updates
              </p>
              <form onSubmit={handleSubscribe} className="flex max-w-md">
                <input
                  type="email"
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  required
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-900/90 border border-slate-700 rounded-l-lg text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-r-lg transition-colors shrink-0 flex items-center space-x-1"
                >
                  <span>Join</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
              {emailSubscribed && (
                <p className="text-xs text-emerald-400 mt-2 flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                  Thank you for subscribing to Eenzee Pharma updates!
                </p>
              )}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center space-x-1.5">
                  <span className="text-slate-600">›</span>
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center space-x-1.5">
                  <span className="text-slate-600">›</span>
                  <span>About Our Company</span>
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center space-x-1.5">
                  <span className="text-slate-600">›</span>
                  <span>Our Services</span>
                </Link>
              </li>
              <li>
                <Link href="/manufacturing" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center space-x-1.5">
                  <span className="text-slate-600">›</span>
                  <span>Manufacturing & Quality</span>
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center space-x-1.5">
                  <span className="text-slate-600">›</span>
                  <span>News & Updates</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center space-x-1.5">
                  <span className="text-slate-600">›</span>
                  <span>Contact Headquarters</span>
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-slate-500 hover:text-emerald-400 transition-colors flex items-center space-x-1.5">
                  <span className="text-slate-600">›</span>
                  <span>News Admin Desk</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Product Divisions */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Therapeutic Divisions
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/products/poultry" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center space-x-1.5">
                  <span className="text-slate-600">›</span>
                  <span>Poultry Healthcare</span>
                </Link>
              </li>
              <li>
                <Link href="/products/livestock" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center space-x-1.5">
                  <span className="text-slate-600">›</span>
                  <span>Cattle & Livestock</span>
                </Link>
              </li>
              <li>
                <Link href="/products/human" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center space-x-1.5">
                  <span className="text-slate-600">›</span>
                  <span>Human Healthcare</span>
                  <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-semibold uppercase">Coming Soon</span>
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center space-x-1.5">
                  <span className="text-slate-600">›</span>
                  <span>Complete Product Index</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center space-x-1.5">
                  <span className="text-slate-600">›</span>
                  <span>Distributor Inquiries</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Office */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Corporate Office
            </h4>
            <ul className="space-y-3 text-xs text-slate-400">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  {companyData.headquarters.address},<br />
                  {companyData.headquarters.city}, {companyData.headquarters.country}
                </span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`tel:${companyData.headquarters.phone}`} className="hover:text-white transition-colors">
                  {companyData.headquarters.phone}
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`mailto:${companyData.headquarters.email}`} className="hover:text-white transition-colors">
                  {companyData.headquarters.email}
                </a>
              </li>
              <li className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{companyData.headquarters.workingHours}</span>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="pt-2 flex items-center space-x-3 text-slate-400">
              <a href="#" className="p-2 rounded-lg bg-slate-900 hover:bg-emerald-600 hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 hover:bg-emerald-600 hover:text-white transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 hover:bg-emerald-600 hover:text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 hover:bg-emerald-600 hover:text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            &copy; {new Date().getFullYear()} <span className="text-slate-300 font-semibold">{companyData.name}</span>. All rights reserved. Registered Pharmaceutical Manufacturer.
          </p>
          <div className="flex items-center space-x-6">
            <button 
              onClick={() => setLegalModal('privacy')} 
              className="hover:text-emerald-400 transition-colors underline-offset-4 hover:underline"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button 
              onClick={() => setLegalModal('terms')} 
              className="hover:text-emerald-400 transition-colors underline-offset-4 hover:underline"
            >
              Terms & Conditions
            </button>
            <span>•</span>
            <Link href="/contact" className="hover:text-emerald-400 transition-colors">
              Regulatory Disclosures
            </Link>
            <span>•</span>
            <Link href="/admin" className="text-slate-500 hover:text-emerald-400 transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Legal Dialog Modal */}
      {legalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-white text-slate-900 rounded-2xl max-w-xl w-full p-6 shadow-2xl relative">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="text-lg font-bold text-slate-900">
                {legalModal === 'privacy' ? 'Eenzee Pharma Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <button 
                onClick={() => setLegalModal(null)}
                className="text-slate-400 hover:text-slate-700 p-1 rounded-lg"
              >
                ✕
              </button>
            </div>
            <div className="py-4 text-xs text-slate-600 space-y-3 max-h-96 overflow-y-auto leading-relaxed">
              <p>
                <strong>1. Corporate Notice:</strong> Eenzee Pharma is committed to the protection of customer and partner data. All inquiries submitted through this portal are processed strictly in accordance with applicable pharmaceutical regulatory laws and data privacy standards.
              </p>
              <p>
                <strong>2. Medical Disclaimer:</strong> Products listed on this website are pharmaceutical formulations intended for use under the guidance of licensed veterinarians or certified medical practitioners. Information provided does not constitute direct medical advice.
              </p>
              <p>
                <strong>3. Intellectual Property:</strong> All brand logos, formulation names, trade dress, and technical documentation are proprietary to Eenzee Pharma.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-200 text-right">
              <button
                onClick={() => setLegalModal(null)}
                className="px-4 py-2 bg-[#1E1B64] hover:bg-[#2b2787] text-white rounded-lg text-xs font-semibold"
              >
                Close Notice
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
