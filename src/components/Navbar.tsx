'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { 
  ChevronDown, 
  Menu, 
  X, 
  Bird, 
  Beef, 
  HeartPulse, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { companyData } from '@/data/company';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setProductsDropdownOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { 
      name: 'Products', 
      href: '/products', 
      hasDropdown: true,
      children: [
        {
          name: 'Poultry Healthcare',
          href: '/products/poultry',
          description: 'Specialized antibiotics, vitamins, respiratory & gut health formulations for broilers and layers.',
          icon: Bird,
          tag: 'Commercialized'
        },
        {
          name: 'Cattle & Livestock',
          href: '/products/livestock',
          description: 'Sterile IV calcium infusions, broad-spectrum injectables, dewormers & metabolic solutions.',
          icon: Beef,
          tag: 'Commercialized'
        },
        {
          name: 'Human Healthcare',
          href: '/products/human',
          description: 'Upcoming expansion: Essential hospital IV care, prescription antibiotics & multivitamins in pipeline.',
          icon: HeartPulse,
          tag: 'Coming Soon'
        }
      ]
    },
    { name: 'Manufacturing & Quality', href: '/manufacturing' },
    { name: 'News', href: '/news' },
    { name: 'About Us', href: '/about' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Main Sticky Navigation Bar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-slate-100'
            : 'bg-white py-4 shadow-sm border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Brand Identity (Visible on both Mobile and Desktop) */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative h-10 w-36 sm:h-12 sm:w-44 md:h-14 md:w-52 transition-transform duration-200 group-hover:scale-[1.02]">
              <Image
                src="/logo.png"
                alt="Eenzee Pharma Logo"
                fill
                priority
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => {
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setProductsDropdownOpen(true)}
                    onMouseLeave={() => setProductsDropdownOpen(false)}
                  >
                    <Link
                      href={link.href}
                      className={`inline-flex items-center px-3.5 py-2 text-sm font-semibold rounded-lg transition-all ${
                        isActive(link.href)
                          ? 'text-[#1E1B64] bg-indigo-50/80 font-bold'
                          : 'text-slate-700 hover:text-[#1E1B64] hover:bg-slate-50'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown
                        className={`ml-1.5 w-4 h-4 transition-transform duration-200 ${
                          productsDropdownOpen ? 'rotate-180 text-emerald-600' : 'text-slate-400'
                        }`}
                      />
                    </Link>

                    {/* Animated Dropdown Menu */}
                    {productsDropdownOpen && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[520px] transition-all duration-200 ease-out animate-in fade-in slide-in-from-top-2">
                        <div className="bg-white rounded-xl shadow-2xl border border-slate-100 p-4 ring-1 ring-black/5">
                          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 px-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                              Therapeutic Divisions
                            </span>
                            <Link
                              href="/products"
                              className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center space-x-1"
                            >
                              <span>View All Products</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>

                          <div className="space-y-1">
                            {link.children?.map((item) => {
                              const IconComponent = item.icon;
                              return (
                                <Link
                                  key={item.name}
                                  href={item.href}
                                  className="flex items-start p-3 rounded-lg hover:bg-slate-50 transition-colors group"
                                >
                                  <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors mr-3 shrink-0">
                                    <IconComponent className="w-5 h-5" />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between">
                                      <p className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                                        {item.name}
                                      </p>
                                      <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 group-hover:bg-emerald-100 group-hover:text-emerald-800 transition-colors">
                                        {item.tag}
                                      </span>
                                    </div>
                                    <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                                      {item.description}
                                    </p>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>

                          <div className="mt-3 pt-3 border-t border-slate-100 bg-slate-50/70 -mx-4 -mb-4 p-3 rounded-b-xl flex items-center justify-between text-xs text-slate-500 px-4">
                            <span className="flex items-center text-emerald-700 font-medium">
                              <ShieldCheck className="w-4 h-4 mr-1 text-emerald-600" />
                              cGMP & Pharmacopeial Standard Formulations
                            </span>
                            <span className="text-slate-400">Strict Quality Control</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-all ${
                    isActive(link.href)
                      ? 'text-[#1E1B64] bg-indigo-50/80 font-bold'
                      : 'text-slate-700 hover:text-[#1E1B64] hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Button */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-lg text-white bg-gradient-to-r from-[#1E1B64] to-[#14124a] hover:from-[#26227c] hover:to-[#1a1758] shadow-sm hover:shadow transition-all duration-200 group"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <Link
              href="/contact"
              className="text-xs font-semibold px-3 py-1.5 rounded-md bg-[#1E1B64] text-white"
            >
              Contact
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top-2">
            <div className="py-2 border-b border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold text-emerald-700">{companyData.tagline}</span>
              <span className="text-slate-400">{companyData.headquarters.phone}</span>
            </div>

            <div className="space-y-1 pt-2">
              <Link
                href="/"
                className={`block px-3 py-2 rounded-lg text-sm font-semibold ${
                  isActive('/') ? 'bg-indigo-50 text-[#1E1B64]' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                Home
              </Link>
              <Link
                href="/services"
                className={`block px-3 py-2 rounded-lg text-sm font-semibold ${
                  isActive('/services') ? 'bg-indigo-50 text-[#1E1B64]' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                Services
              </Link>

              {/* Products Submenu */}
              <div className="py-1">
                <Link
                  href="/products"
                  className="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-bold text-[#1E1B64] bg-slate-50"
                >
                  <span>Our Products</span>
                  <span className="text-xs text-emerald-600 font-semibold">View All</span>
                </Link>
                <div className="pl-4 pr-2 mt-1 space-y-1 border-l-2 border-emerald-500 ml-3">
                  <Link
                    href="/products/poultry"
                    className="flex items-center space-x-2 py-1.5 text-xs font-semibold text-slate-700 hover:text-emerald-700"
                  >
                    <Bird className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Poultry Healthcare</span>
                  </Link>
                  <Link
                    href="/products/livestock"
                    className="flex items-center space-x-2 py-1.5 text-xs font-semibold text-slate-700 hover:text-emerald-700"
                  >
                    <Beef className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Cattle & Livestock</span>
                  </Link>
                  <Link
                    href="/products/human"
                    className="flex items-center justify-between py-1.5 text-xs font-semibold text-slate-700 hover:text-emerald-700"
                  >
                    <div className="flex items-center space-x-2">
                      <HeartPulse className="w-3.5 h-3.5 text-amber-500" />
                      <span>Human Healthcare</span>
                    </div>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-bold uppercase">
                      Coming Soon
                    </span>
                  </Link>
                </div>
              </div>

              <Link
                href="/manufacturing"
                className={`block px-3 py-2 rounded-lg text-sm font-semibold ${
                  isActive('/manufacturing') ? 'bg-indigo-50 text-[#1E1B64]' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                Manufacturing & Quality
              </Link>
              <Link
                href="/news"
                className={`block px-3 py-2 rounded-lg text-sm font-semibold ${
                  isActive('/news') ? 'bg-indigo-50 text-[#1E1B64]' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                News & Updates
              </Link>
              <Link
                href="/about"
                className={`block px-3 py-2 rounded-lg text-sm font-semibold ${
                  isActive('/about') ? 'bg-indigo-50 text-[#1E1B64]' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                About Us
              </Link>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col space-y-2">
              <Link
                href="/contact"
                className="w-full text-center py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow"
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
