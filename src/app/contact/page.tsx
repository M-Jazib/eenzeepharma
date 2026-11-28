'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import PageHeader from '@/components/PageHeader';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  Building, 
  MessageSquare,
  Linkedin,
  Facebook,
  Twitter,
  Instagram
} from 'lucide-react';
import { companyData } from '@/data/company';

function ContactFormInner() {
  const searchParams = useSearchParams();
  const productParam = searchParams.get('product');
  const subjectParam = searchParams.get('subject');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    division: 'Poultry Healthcare',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (productParam) {
      setFormData(prev => ({
        ...prev,
        subject: `Inquiry Regarding Product: ${productParam}`,
        message: `Hello Eenzee Pharma Team,\n\nI would like to inquire about pricing, minimum order quantities, and batch delivery schedules for ${productParam}.`
      }));
    } else if (subjectParam) {
      setFormData(prev => ({
        ...prev,
        subject: subjectParam
      }));
    }
  }, [productParam, subjectParam]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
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
    <>
      <PageHeader
        badge="Direct Corporate Channel"
        title="Contact Eenzee Pharma"
        subtitle="Let's build a healthier future together. Connect with our corporate headquarters for product supplies, technical support, or distributor partnerships."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Office Coordinates & Socials (Cols 5) */}
            <div className="lg:col-span-5 space-y-8">
              
              <div className="bg-white rounded-2xl p-8 border border-slate-200/90 shadow-sm space-y-6">
                <div>
                  <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                    Corporate Headquarters
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 mt-1">
                    Connect With Our Team
                  </h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    We welcome inquiries from commercial poultry farms, progressive livestock owners, hospitals, pharmacies, and wholesale distributors.
                  </p>
                </div>

                <div className="space-y-4 pt-2 text-xs">
                  <div className="flex items-start space-x-3.5">
                    <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <strong className="block text-slate-900 text-sm">Industrial Complex Address:</strong>
                      <span className="text-slate-600 leading-relaxed">
                        {companyData.headquarters.address}<br />
                        {companyData.headquarters.city}, {companyData.headquarters.country}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <strong className="block text-slate-900 text-sm">Telephone Contacts:</strong>
                      <a href={`tel:${companyData.headquarters.phone}`} className="text-slate-600 hover:text-emerald-700 font-medium block">
                        {companyData.headquarters.phone} (Main Exchange)
                      </a>
                      <a href={`tel:${companyData.headquarters.altPhone}`} className="text-slate-500 hover:text-emerald-700 block mt-0.5">
                        {companyData.headquarters.altPhone} (Mobile / WhatsApp)
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <strong className="block text-slate-900 text-sm">Official Email:</strong>
                      <a href={`mailto:${companyData.headquarters.email}`} className="text-slate-600 hover:text-emerald-700 block">
                        {companyData.headquarters.email}
                      </a>
                      <a href={`mailto:${companyData.headquarters.supportEmail}`} className="text-slate-500 hover:text-emerald-700 block mt-0.5">
                        {companyData.headquarters.supportEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <strong className="block text-slate-900 text-sm">Operational Hours:</strong>
                      <span className="text-slate-600">{companyData.headquarters.workingHours}</span>
                    </div>
                  </div>
                </div>

                {/* Social Channels */}
                <div className="pt-6 border-t border-slate-100">
                  <p className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                    Corporate Social Profiles
                  </p>
                  <div className="flex items-center space-x-3 text-slate-500">
                    <a href="#" className="p-2.5 rounded-xl bg-slate-100 hover:bg-emerald-600 hover:text-white transition-colors" aria-label="LinkedIn">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a href="#" className="p-2.5 rounded-xl bg-slate-100 hover:bg-emerald-600 hover:text-white transition-colors" aria-label="Facebook">
                      <Facebook className="w-4 h-4" />
                    </a>
                    <a href="#" className="p-2.5 rounded-xl bg-slate-100 hover:bg-emerald-600 hover:text-white transition-colors" aria-label="Twitter">
                      <Twitter className="w-4 h-4" />
                    </a>
                    <a href="#" className="p-2.5 rounded-xl bg-slate-100 hover:bg-emerald-600 hover:text-white transition-colors" aria-label="Instagram">
                      <Instagram className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Service SLA badge */}
              <div className="p-5 rounded-2xl bg-[#0C1222] text-white flex items-center space-x-4 shadow-lg border border-slate-800">
                <ShieldCheck className="w-8 h-8 text-emerald-400 shrink-0" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">Response Commitment</h4>
                  <p className="text-xs text-slate-300 mt-0.5">All distributor and technical inquiries receive a structured response within 24 business hours.</p>
                </div>
              </div>

            </div>

            {/* Right Column: Interactive Form & Map (Cols 7) */}
            <div className="lg:col-span-7 space-y-8">
              
              <div className="bg-white rounded-2xl p-8 border border-slate-200/90 shadow-sm">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-slate-900">
                    Send an Official Message
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Please provide complete details so we can assign your inquiry to the relevant division consultant.
                  </p>
                </div>

                {status === 'success' ? (
                  <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4 animate-in fade-in">
                    <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h4 className="text-lg font-bold text-emerald-900">
                      Message Dispatched to Corporate Desk
                    </h4>
                    <p className="text-xs text-emerald-700 max-w-md mx-auto leading-relaxed">
                      Thank you for contacting Eenzee Pharma. An account officer or veterinary consultant has been notified and will reach out to your provided contact details promptly.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {status === 'error' && (
                      <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center space-x-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>Please enter your Full Name, Email, and Message.</span>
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
                          placeholder="e.g. Dr. Salman Khan"
                          required
                          className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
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
                          placeholder="e.g. name@company.com"
                          required
                          className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Phone Number / WhatsApp
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+92 300 1234567"
                          className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Division Focus
                        </label>
                        <select
                          value={formData.division}
                          onChange={(e) => setFormData({ ...formData, division: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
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
                        placeholder="e.g. Distribution inquiry for northern zone"
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Your Detailed Message *
                      </label>
                      <textarea
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Please provide details regarding your required products, volumes, or question..."
                        required
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                    >
                      {status === 'submitting' ? (
                        <span>Transmitting Your Inquiry...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Official Inquiry</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>

              {/* Interactive Google Map / Location Card */}
              <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm">
                <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-bold">Industrial Estate Phase II, Manufacturing Corridor</span>
                  </div>
                  <span className="text-[10px] text-slate-400">Google Maps Location</span>
                </div>
                {/* Embed container */}
                <div className="h-64 sm:h-72 w-full bg-slate-100 relative">
                  <iframe
                    title="Eenzee Pharma Location Map"
                    src="https://maps.google.com/maps?q=Industrial+Estate+Pakistan&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>
    </>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-xs text-slate-500">Loading contact channel...</div>}>
      <ContactFormInner />
    </Suspense>
  );
}
