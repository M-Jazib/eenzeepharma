'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface PageHeaderProps {
  badge?: string;
  title: string;
  subtitle: string;
  breadcrumbs: {
    label: string;
    href?: string;
  }[];
}

export default function PageHeader({
  badge,
  title,
  subtitle,
  breadcrumbs
}: PageHeaderProps) {
  return (
    <div className="relative bg-[#070c18] text-white py-16 lg:py-20 overflow-hidden border-b border-slate-800">
      {/* Ambient background glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-grid-subtle opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumb row */}
        <nav className="flex items-center space-x-2 text-xs text-slate-400 mb-6">
          <Link href="/" className="hover:text-emerald-400 flex items-center transition-colors">
            <Home className="w-3.5 h-3.5 mr-1 text-emerald-500" />
            <span>Home</span>
          </Link>
          {breadcrumbs.map((item, idx) => (
            <React.Fragment key={idx}>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              {item.href ? (
                <Link href={item.href} className="hover:text-emerald-400 transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className="text-emerald-400 font-semibold">{item.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* Header content */}
        <div className="max-w-3xl space-y-4">
          {badge && (
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-wider">
              <span>{badge}</span>
            </div>
          )}
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}
