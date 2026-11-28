'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import PageHeader from '@/components/PageHeader';
import { Calendar, Clock, ArrowRight, Newspaper, User, Tag, PlusCircle, Settings } from 'lucide-react';
import { newsArticles, NewsArticle } from '@/data/news';

export default function NewsPage() {
  const [articles, setArticles] = useState<NewsArticle[]>(newsArticles);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    // Dynamically fetch latest articles from server
    fetch('/api/news')
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error('Failed to load news');
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setArticles(data);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  // Compute unique dynamic categories from articles
  const categories = [
    'all',
    ...Array.from(new Set(articles.map((a) => a.category).filter(Boolean)))
  ];

  const filteredNews = articles.filter(
    (a) => selectedCategory === 'all' || a.category === selectedCategory
  );

  const featured = articles[0];

  return (
    <>
      <PageHeader
        badge="Press & Communications"
        title="News, Events & Industry Updates"
        subtitle="Stay updated on Eenzee Pharma corporate announcements, scientific symposiums, product launches, and technological developments."
        breadcrumbs={[{ label: 'News' }]}
      />

      {/* Featured Headline Story */}
      {featured && (
        <section className="py-12 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white overflow-hidden relative shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-emerald-500/20 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
                    <span>Featured Headline</span>
                    <span>•</span>
                    <span>{featured.category}</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    <Link href={`/news/${featured.slug}`} className="hover:text-emerald-400 transition-colors">
                      {featured.title}
                    </Link>
                  </h2>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {featured.summary}
                  </p>

                  <div className="flex items-center space-x-4 text-xs text-slate-400 pt-2">
                    <span className="flex items-center space-x-1.5">
                      <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{featured.date}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1.5">
                      <Clock className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{featured.readTime}</span>
                    </span>
                  </div>

                  <div className="pt-2 flex items-center space-x-4">
                    <Link
                      href={`/news/${featured.slug}`}
                      className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow"
                    >
                      <span>Read Full Report</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden">
                  <Image
                    src={featured.imageUrl}
                    alt={featured.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Category Filter Pills & News Grid */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Category Tabs & Admin Portal Shortcut */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-4 border-b border-slate-200">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all capitalize ${
                    selectedCategory === cat
                      ? 'bg-[#1E1B64] text-white shadow'
                      : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  {cat === 'all' ? 'All Updates' : cat}
                </button>
              ))}
            </div>

            <Link
              href="/admin"
              className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-500 hover:text-emerald-700 bg-white px-3.5 py-1.5 rounded-lg border border-slate-200 shrink-0 shadow-sm"
              title="Admin story publisher"
            >
              <Settings className="w-3.5 h-3.5 text-emerald-600" />
              <span>Admin Desk</span>
            </Link>
          </div>

          {/* Grid of Articles */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((article) => (
              <article
                key={article.slug}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-premium-hover transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                    <Image
                      src={article.imageUrl}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#1E1B64]/90 backdrop-blur-md text-white text-[10px] font-bold">
                      {article.category}
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center space-x-3 text-[11px] text-slate-400">
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3 text-emerald-600" />
                        <span>{article.date}</span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3 h-3 text-emerald-600" />
                        <span>{article.readTime}</span>
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug">
                      <Link href={`/news/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>

                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                      {article.summary}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link
                    href={`/news/${article.slug}`}
                    className="inline-flex items-center text-xs font-bold text-[#1E1B64] hover:text-emerald-700 group/link"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}
