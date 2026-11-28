'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ArrowRight, 
  Send, 
  CheckCircle2, 
  ShieldCheck,
  Building,
  AlertCircle
} from 'lucide-react';
import { companyData } from '@/data/company';

export default function ContactCTA() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    division: 'Poultry Healthcare',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        division: 'Poultry Healthcare',
        subject: '',
        message: ''
      });
    }, 1200);
  };

  return (
    <section className="py-20 lg:py-28 bg-[#070c18] text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/3 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Prominent CTA Banner Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Get in Touch With Us</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Let&apos;s Build a Healthier Future Together.
          </h2>

          <p className="text-base text-slate-300 leading-relaxed">
            Partner with <strong className="text-emerald-400 font-semibold">{companyData.name}</strong> for wholesale distribution, hospital supplies, veterinary farm programs, or technical inquiries.
          </p>
        </div>

        {/* Contact Grid: Details on Left, Interactive Form on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Corporate Office Coordinates (Cols 5) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 backdrop-blur-md">
              <h3 className="text-xl font-bold text-white flex items-center space-x-2">
                <Building className="w-5 h-5 text-emerald-400" />
                <span>Headquarters & Inquiries</span>
              </h3>

              <p className="text-xs text-slate-400 leading-relaxed">
                Our customer relationship officers and technical veterinary team are ready to answer your questions regarding batch supplies, price lists, and formulation data.
              </p>

              <div className="space-y-4 pt-2 text-xs">
                <div className="flex items-start space-x-3.5 text-slate-300">
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-white text-sm">Main Office Address:</strong>
                    <span>{companyData.headquarters.address}</span><br />
                    <span>{companyData.headquarters.city}, {companyData.headquarters.country}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5 text-slate-300">
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-white text-sm">Direct Phone:</strong>
                    <a href={`tel:${companyData.headquarters.phone}`} className="hover:text-emerald-400 transition-colors">
                      {companyData.headquarters.phone}
                    </a>
                    <span className="text-slate-500 block text-[11px]">Alt: {companyData.headquarters.altPhone}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5 text-slate-300">
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-white text-sm">Corporate Email:</strong>
                    <a href={`mailto:${companyData.headquarters.email}`} className="hover:text-emerald-400 transition-colors">
                      {companyData.headquarters.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5 text-slate-300">
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-white text-sm">Operating Hours:</strong>
                    <span>{companyData.headquarters.workingHours}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center space-x-2 text-xs text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>Immediate 24hr response to distributor inquiries</span>
              </div>
            </div>
          </div>

          {/* Right Column: Functional Inquiry Form (Cols 7) */}
          <div className="lg:col-span-7">
            <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-100">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-900">
                  Send a Direct Message
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Fill out the form below. Our corporate desk will route your inquiry to the relevant division lead.
                </p>
              </div>

              {status === 'success' ? (
                <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-3 animate-in fade-in">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-emerald-900">
                    Inquiry Received Successfully!
                  </h4>
                  <p className="text-xs text-emerald-700 max-w-md mx-auto">
                    Thank you for reaching out to Eenzee Pharma. A representative from our commercial team will contact you within 24 business hours.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-3 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-lg transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {status === 'error' && (
                    <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-center space-x-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>Please complete all required fields (Name, Email, and Message).</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Dr. Muhammad Tariq"
                        required
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. contact@business.com"
                        required
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+92 300 1234567"
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Division of Interest
                      </label>
                      <select
                        value={formData.division}
                        onChange={(e) => setFormData({ ...formData, division: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                      >
                        <option value="Poultry Healthcare">Poultry Healthcare</option>
                        <option value="Cattle & Livestock">Cattle & Livestock</option>
                        <option value="Human Healthcare">Human Healthcare</option>
                        <option value="Contract & Toll Manufacturing">Contract / Toll Manufacturing</option>
                        <option value="Quality & Regulatory">Quality & Regulatory Documentation</option>
                        <option value="Other Inquiries">General Corporate Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Distribution inquiry for Punjab poultry belt"
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Message / Inquiry Details *
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Specify your requirements, required product volumes, or questions..."
                      required
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {status === 'submitting' ? (
                      <span>Sending Your Inquiry...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Official Inquiry</span>
                      </>
                    )}
                  </button>

                  <p className="text-[10px] text-slate-400 text-center pt-1">
                    Your details are protected under corporate confidentiality and used exclusively for official correspondence.
                  </p>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
