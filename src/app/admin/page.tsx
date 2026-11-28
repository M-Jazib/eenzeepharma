'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  PlusCircle, 
  Trash2, 
  Edit3, 
  ExternalLink, 
  CheckCircle2, 
  AlertCircle, 
  Lock, 
  Unlock, 
  Newspaper, 
  Image as ImageIcon, 
  Calendar, 
  Clock, 
  User, 
  Tag, 
  RefreshCw, 
  Search,
  ArrowLeft,
  Sparkles,
  Layers
} from 'lucide-react';

interface NewsArticle {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  content: string[];
  imageUrl: string;
  author: string;
}

const PRESET_IMAGES = [
  {
    label: "Sterile Cleanroom Lab",
    url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80"
  },
  {
    label: "Poultry Biosecurity",
    url: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=1000&q=80"
  },
  {
    label: "Dairy Cattle Pasture",
    url: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=1000&q=80"
  },
  {
    label: "Analytical HPLC Lab",
    url: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80"
  },
  {
    label: "Pharmaceutical Manufacturing",
    url: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1000&q=80"
  }
];

const CATEGORIES = [
  "Corporate Expansion",
  "Veterinary Science",
  "Poultry Healthcare",
  "Livestock Healthcare",
  "Quality Assurance",
  "Exhibitions & Events",
  "Regulatory & DRAP Update"
];

export default function AdminNewsPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passcode, setPasscode] = useState<string>('');
  const [passcodeError, setPasscodeError] = useState<string>('');

  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'list' | 'editor'>('list');

  // Form State
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Corporate Expansion',
    date: '',
    readTime: '4 min read',
    summary: '',
    content: '',
    imageUrl: PRESET_IMAGES[0].url,
    author: 'Eenzee Corporate Communications'
  });
  const [formStatus, setFormStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: ''
  });
  const [submitting, setSubmitting] = useState<boolean>(false);

  useEffect(() => {
    // Check local storage for authenticated session
    const savedAuth = localStorage.getItem('eenzee_admin_auth');
    if (savedAuth === 'true') {
      setIsAuthenticated(true);
    }
    fetchArticles();
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === 'eenzee2026' || passcode === 'admin123' || passcode === '123456') {
      setIsAuthenticated(true);
      localStorage.setItem('eenzee_admin_auth', 'true');
      setPasscodeError('');
    } else {
      setPasscodeError('Invalid passcode. Please enter the authorized Eenzee Pharma code.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('eenzee_admin_auth');
  };

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/news');
      if (res.ok) {
        const data = await res.json();
        setArticles(data);
      }
    } catch (err) {
      console.error('Failed to fetch news:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleNewStory = () => {
    setEditingSlug(null);
    setFormData({
      title: '',
      category: 'Corporate Expansion',
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      readTime: '4 min read',
      summary: '',
      content: '',
      imageUrl: PRESET_IMAGES[0].url,
      author: 'Eenzee Corporate Communications'
    });
    setFormStatus({ type: null, message: '' });
    setActiveTab('editor');
  };

  const handleEditStory = (article: NewsArticle) => {
    setEditingSlug(article.slug);
    setFormData({
      title: article.title,
      category: article.category,
      date: article.date,
      readTime: article.readTime,
      summary: article.summary,
      content: Array.isArray(article.content) ? article.content.join('\n\n') : '',
      imageUrl: article.imageUrl,
      author: article.author
    });
    setFormStatus({ type: null, message: '' });
    setActiveTab('editor');
  };

  const handleDeleteStory = async (slug: string, title: string) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/news?slug=${encodeURIComponent(slug)}`, {
        method: 'DELETE'
      });

      if (res.ok) {
        setArticles((prev) => prev.filter((a) => a.slug !== slug));
      } else {
        alert('Failed to delete story. Please try again.');
      }
    } catch (err) {
      console.error(err);
      alert('Error connecting to server.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormStatus({ type: null, message: '' });

    try {
      const isEditing = editingSlug !== null;
      const url = '/api/news';
      const method = isEditing ? 'PUT' : 'POST';

      const payload = {
        ...formData,
        ...(isEditing ? { slug: editingSlug } : {})
      };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (res.ok) {
        setFormStatus({
          type: 'success',
          message: isEditing ? 'Story updated successfully!' : 'New story published live!'
        });
        await fetchArticles();
        setTimeout(() => {
          setActiveTab('list');
        }, 1200);
      } else {
        setFormStatus({
          type: 'error',
          message: data.error || 'Failed to save story.'
        });
      }
    } catch (err) {
      setFormStatus({
        type: 'error',
        message: 'Network error. Please try again.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  const filteredArticles = articles.filter(
    (a) =>
      a.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      a.category.toLowerCase().includes(searchFilter.toLowerCase()) ||
      a.author.toLowerCase().includes(searchFilter.toLowerCase())
  );

  // Authentication Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-slate-100 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
              <Lock className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Eenzee Pharma News Desk
            </h2>
            <p className="text-xs text-slate-500">
              Enter authorized administrator passcode to manage press releases and corporate stories.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Admin Passcode
              </label>
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode (e.g. eenzee2026)"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:bg-white focus:outline-none transition-all"
                autoFocus
              />
              {passcodeError && (
                <p className="text-xs text-rose-600 mt-1.5 flex items-center space-x-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{passcodeError}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-emerald-950/20 transition-all hover:scale-[1.01]"
            >
              Access News Portal
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
            <span>Passcode: <code className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded font-mono">eenzee2026</code></span>
            <Link href="/" className="hover:text-emerald-600 transition-colors font-medium">
              Return to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      
      {/* Top Admin Navigation Header */}
      <header className="bg-slate-900 text-white sticky top-0 z-40 border-b border-slate-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link href="/" className="text-sm font-black tracking-wider text-emerald-400 flex items-center space-x-1.5">
              <span>EENZEE PHARMA</span>
            </Link>
            <span className="text-slate-600">/</span>
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              News Administration Panel
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <Link
              href="/news"
              target="_blank"
              className="inline-flex items-center space-x-1.5 text-xs text-slate-300 hover:text-white px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              <span>View Public News</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={handleLogout}
              className="text-xs text-rose-400 hover:text-rose-300 px-3 py-1.5 rounded-lg hover:bg-rose-950/30 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Dashboard Title & Overview Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Corporate News & Press Releases
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Create, edit, and publish official announcements, scientific symposiums, and product launches.
            </p>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <button
              onClick={handleNewStory}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all hover:scale-105"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Publish New Story</span>
            </button>
            <button
              onClick={() => { setActiveTab('list'); fetchArticles(); }}
              className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors"
              title="Refresh stories list"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Tab Switcher if Editing */}
        <div className="flex items-center space-x-2 border-b border-slate-200">
          <button
            onClick={() => setActiveTab('list')}
            className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center space-x-2 ${
              activeTab === 'list'
                ? 'border-emerald-600 text-emerald-800'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Newspaper className="w-4 h-4" />
            <span>Published Stories ({articles.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('editor')}
            className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center space-x-2 ${
              activeTab === 'editor'
                ? 'border-emerald-600 text-emerald-800'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Edit3 className="w-4 h-4" />
            <span>{editingSlug ? 'Edit Story' : 'Story Editor'}</span>
          </button>
        </div>

        {/* TAB 1: STORY LIST */}
        {activeTab === 'list' && (
          <div className="space-y-6">
            
            {/* Search Filter Bar */}
            <div className="flex items-center justify-between gap-4">
              <div className="relative max-w-sm w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  placeholder="Filter by title, category, or author..."
                  className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900"
                />
              </div>

              <p className="text-xs text-slate-500 font-medium">
                Showing {filteredArticles.length} of {articles.length} total articles
              </p>
            </div>

            {/* Articles Table / Cards */}
            {loading ? (
              <div className="py-20 text-center text-slate-400 text-xs">
                Loading articles...
              </div>
            ) : filteredArticles.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
                <Newspaper className="w-10 h-10 text-slate-300 mx-auto" />
                <h3 className="text-sm font-bold text-slate-800">No stories match your filter</h3>
                <p className="text-xs text-slate-500">Try a different search or publish a new story.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.map((article) => (
                  <div
                    key={article.slug}
                    className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      {/* Image Preview */}
                      <div className="relative h-44 w-full bg-slate-100">
                        <Image
                          src={article.imageUrl}
                          alt={article.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-slate-950/75 backdrop-blur-md text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                          {article.category}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-5 space-y-2">
                        <div className="flex items-center space-x-2 text-[10px] text-slate-400">
                          <Calendar className="w-3 h-3 text-emerald-600" />
                          <span>{article.date}</span>
                          <span>•</span>
                          <Clock className="w-3 h-3 text-emerald-600" />
                          <span>{article.readTime}</span>
                        </div>

                        <h3 className="text-base font-bold text-slate-900 leading-snug line-clamp-2">
                          {article.title}
                        </h3>

                        <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                          {article.summary}
                        </p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="p-4 pt-0 border-t border-slate-100 flex items-center justify-between gap-2">
                      <Link
                        href={`/news/${article.slug}`}
                        target="_blank"
                        className="inline-flex items-center space-x-1 text-xs font-bold text-slate-600 hover:text-emerald-700"
                      >
                        <span>View</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleEditStory(article)}
                          className="p-2 rounded-lg bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200 transition-colors"
                          title="Edit Story"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteStory(article.slug, article.title)}
                          className="p-2 rounded-lg bg-slate-50 hover:bg-rose-50 text-slate-700 hover:text-rose-600 border border-slate-200 transition-colors"
                          title="Delete Story"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        )}

        {/* TAB 2: STORY EDITOR (CREATE OR EDIT) */}
        {activeTab === 'editor' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form Column (Cols 8) */}
            <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">
                    {editingSlug ? 'Edit Article Details' : 'Compose New Article'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Fill in the official report, upload imagery, and specify editorial categories.
                  </p>
                </div>
                {editingSlug && (
                  <span className="text-xs bg-amber-50 text-amber-800 font-bold px-2.5 py-1 rounded-md border border-amber-200">
                    Editing Mode
                  </span>
                )}
              </div>

              {formStatus.message && (
                <div
                  className={`p-4 rounded-xl text-xs flex items-center space-x-2 ${
                    formStatus.type === 'success'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-50 text-rose-800 border border-rose-200'
                  }`}
                >
                  {formStatus.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  )}
                  <span>{formStatus.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Title */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Story Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Eenzee Pharma Expands Sterile Injectable Unit"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-900 focus:outline-none"
                  />
                </div>

                {/* Category & Author Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Category *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-900 focus:outline-none"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Author / Department
                    </label>
                    <input
                      type="text"
                      value={formData.author}
                      onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                      placeholder="e.g. Corporate Communications Team"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-900 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Date & Read Time Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Publication Date
                    </label>
                    <input
                      type="text"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      placeholder="e.g. November 28, 2026"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Estimated Read Time
                    </label>
                    <input
                      type="text"
                      value={formData.readTime}
                      onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                      placeholder="e.g. 4 min read"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-900 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Short Summary */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Executive Summary / Excerpt *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={formData.summary}
                    onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                    placeholder="Short 1-2 sentence preview that appears on news cards and headlines..."
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-normal focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-900 focus:outline-none"
                  />
                </div>

                {/* Featured Image Selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Featured Image URL *
                  </label>
                  <input
                    type="url"
                    required
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    placeholder="Paste image URL or pick a pharmaceutical preset below..."
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-900 focus:outline-none"
                  />

                  {/* Preset Pills */}
                  <div className="mt-2 space-y-1.5">
                    <p className="text-[10px] uppercase font-bold text-slate-400">
                      Quick Preset Images:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {PRESET_IMAGES.map((preset, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setFormData({ ...formData, imageUrl: preset.url })}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all border ${
                            formData.imageUrl === preset.url
                              ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                              : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Full Article Content */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Full Article Content * (Separate paragraphs with blank lines)
                  </label>
                  <textarea
                    rows={8}
                    required
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    placeholder="Write or paste the full official story here. Double enter (blank line) creates separate paragraphs automatically..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-normal focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-900 focus:outline-none leading-relaxed"
                  />
                </div>

                {/* Submit Buttons */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab('list')}
                    className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition-all disabled:opacity-50"
                  >
                    {submitting ? 'Saving Story...' : editingSlug ? 'Update Story' : 'Publish Story'}
                  </button>
                </div>

              </form>
            </div>

            {/* Live Preview Column (Cols 4) */}
            <div className="lg:col-span-4 sticky top-24 space-y-4">
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-2">
                  Live Card Preview (How it looks on website)
                </span>

                <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                  <div className="relative h-44 w-full bg-slate-900">
                    <Image
                      src={formData.imageUrl || PRESET_IMAGES[0].url}
                      alt="Preview"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-slate-950/75 backdrop-blur-md text-[9px] font-bold text-emerald-400 uppercase tracking-wider">
                      {formData.category}
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <div className="flex items-center space-x-2 text-[10px] text-slate-400">
                      <span>{formData.date || 'Today'}</span>
                      <span>•</span>
                      <span>{formData.readTime}</span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug">
                      {formData.title || 'Your Article Title Goes Here'}
                    </h4>

                    <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                      {formData.summary || 'Summary preview will display right here on the public news feed.'}
                    </p>

                    <div className="pt-2 flex items-center justify-between text-[11px] font-bold text-emerald-700">
                      <span>Read Full Report &rarr;</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-100 text-xs text-slate-500 space-y-1">
                <p className="font-bold text-slate-700">Quick Editorial Note:</p>
                <p>When you click Publish, this story instantly updates on both the main <Link href="/news" className="text-emerald-700 font-bold underline">/news</Link> listing and its dedicated story page.</p>
              </div>
            </div>

          </div>
        )}

      </main>
    </div>
  );
}
