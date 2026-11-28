import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/PageHeader';
import { Calendar, Clock, User, ArrowLeft, Share2, Tag, ArrowRight } from 'lucide-react';
import fs from 'fs';
import path from 'path';
import { newsArticles as fallbackArticles, NewsArticle } from '@/data/news';

export const dynamic = 'force-dynamic';

function getArticles(): NewsArticle[] {
  try {
    const jsonPath = path.join(process.cwd(), 'src', 'data', 'news.json');
    if (fs.existsSync(jsonPath)) {
      const fileData = fs.readFileSync(jsonPath, 'utf8');
      const parsed = JSON.parse(fileData);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Error loading news.json:', err);
  }
  return fallbackArticles;
}

export async function generateStaticParams() {
  const articles = getArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default function NewsArticlePage({ params }: { params: { slug: string } }) {
  const articles = getArticles();
  const article = articles.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <>
      <PageHeader
        badge={article.category}
        title={article.title}
        subtitle={article.summary}
        breadcrumbs={[
          { label: 'News', href: '/news' },
          { label: article.title }
        ]}
      />

      <article className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Metadata bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100 text-xs text-slate-500 mb-8">
            <div className="flex items-center space-x-4">
              <span className="flex items-center space-x-1.5 font-medium text-slate-700">
                <User className="w-3.5 h-3.5 text-emerald-600" />
                <span>{article.author}</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1.5">
                <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                <span>{article.date}</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                <span>{article.readTime}</span>
              </span>
            </div>

            <Link
              href="/news"
              className="inline-flex items-center space-x-1 text-emerald-700 hover:text-emerald-800 font-bold"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to News Index</span>
            </Link>
          </div>

          {/* Featured Image */}
          <div className="relative h-80 sm:h-[420px] w-full rounded-2xl overflow-hidden shadow-2xl mb-10 bg-slate-100">
            <Image
              src={article.imageUrl}
              alt={article.title}
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Article Body */}
          <div className="space-y-6 text-slate-700 text-base leading-relaxed">
            {article.content.map((paragraph, idx) => (
              <p key={idx} className={idx === 0 ? "text-lg text-slate-900 font-normal leading-relaxed" : ""}>
                {paragraph}
              </p>
            ))}
          </div>

          {/* Corporate Boilerplate callout */}
          <div className="mt-12 p-6 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-2">
            <h4 className="font-bold text-slate-900">About Eenzee Pharma Communications</h4>
            <p className="leading-relaxed">
              Official press notices and updates released by Eenzee Pharma reflect verified institutional developments. For media queries, interview requests, or commercial inquiries, contact our corporate desk at info@eenzeepharma.com.
            </p>
          </div>

          {/* Related Articles */}
          {related.length > 0 && (
            <div className="mt-16 pt-12 border-t border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-6">
                More Recent Stories
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/news/${item.slug}`}
                    className="group block p-4 rounded-xl border border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all"
                  >
                    <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">
                      {item.category}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors mt-1 line-clamp-2">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-2 line-clamp-2">
                      {item.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>
      </article>
    </>
  );
}
