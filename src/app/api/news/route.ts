import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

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

const newsFilePath = path.join(process.cwd(), 'src', 'data', 'news.json');

function readNews(): NewsArticle[] {
  try {
    if (fs.existsSync(newsFilePath)) {
      const data = fs.readFileSync(newsFilePath, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error reading news file:', error);
  }
  return [];
}

function writeNews(articles: NewsArticle[]): boolean {
  try {
    fs.writeFileSync(newsFilePath, JSON.stringify(articles, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing news file:', error);
    return false;
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get('slug');

  const articles = readNews();

  if (slug) {
    const article = articles.find((a) => a.slug === slug);
    if (!article) {
      return NextResponse.json({ error: 'Article not found' }, { status: 404 });
    }
    return NextResponse.json(article);
  }

  return NextResponse.json(articles);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, category, date, readTime, summary, content, imageUrl, author } = body;

    if (!title || !category || !summary) {
      return NextResponse.json(
        { error: 'Title, category, and summary are required fields.' },
        { status: 400 }
      );
    }

    const articles = readNews();

    // Auto-generate a clean, URL-friendly slug
    let baseSlug = title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');

    if (!baseSlug) {
      baseSlug = `article-${Date.now()}`;
    }

    let uniqueSlug = baseSlug;
    let counter = 1;
    while (articles.some((a) => a.slug === uniqueSlug)) {
      uniqueSlug = `${baseSlug}-${counter}`;
      counter++;
    }

    // Format content: accept array or multi-line string
    let parsedContent: string[] = [];
    if (Array.isArray(content)) {
      parsedContent = content.filter((p) => typeof p === 'string' && p.trim().length > 0);
    } else if (typeof content === 'string') {
      parsedContent = content
        .split('\n\n')
        .map((p) => p.trim())
        .filter((p) => p.length > 0);
    }

    if (parsedContent.length === 0) {
      parsedContent = [summary];
    }

    const newArticle: NewsArticle = {
      slug: uniqueSlug,
      title: title.trim(),
      category: category.trim(),
      date: date || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      readTime: readTime || '4 min read',
      summary: summary.trim(),
      content: parsedContent,
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80',
      author: author || 'Eenzee Corporate Communications'
    };

    // Prepend new article so it appears at top of news
    articles.unshift(newArticle);

    if (writeNews(articles)) {
      return NextResponse.json({ success: true, article: newArticle }, { status: 201 });
    } else {
      return NextResponse.json({ error: 'Failed to save article to disk.' }, { status: 500 });
    }
  } catch (error) {
    console.error('POST /api/news error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { slug, title, category, date, readTime, summary, content, imageUrl, author } = body;

    if (!slug) {
      return NextResponse.json({ error: 'Slug is required for editing.' }, { status: 400 });
    }

    const articles = readNews();
    const index = articles.findIndex((a) => a.slug === slug);

    if (index === -1) {
      return NextResponse.json({ error: 'Article not found.' }, { status: 404 });
    }

    let parsedContent = articles[index].content;
    if (Array.isArray(content)) {
      parsedContent = content.filter((p) => typeof p === 'string' && p.trim().length > 0);
    } else if (typeof content === 'string') {
      parsedContent = content
        .split('\n\n')
        .map((p) => p.trim())
        .filter((p) => p.length > 0);
    }

    articles[index] = {
      ...articles[index],
      title: title !== undefined ? title.trim() : articles[index].title,
      category: category !== undefined ? category.trim() : articles[index].category,
      date: date !== undefined ? date : articles[index].date,
      readTime: readTime !== undefined ? readTime : articles[index].readTime,
      summary: summary !== undefined ? summary.trim() : articles[index].summary,
      content: parsedContent,
      imageUrl: imageUrl !== undefined ? imageUrl : articles[index].imageUrl,
      author: author !== undefined ? author.trim() : articles[index].author
    };

    if (writeNews(articles)) {
      return NextResponse.json({ success: true, article: articles[index] });
    } else {
      return NextResponse.json({ error: 'Failed to update article.' }, { status: 500 });
    }
  } catch (error) {
    console.error('PUT /api/news error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');

    if (!slug) {
      return NextResponse.json({ error: 'Slug parameter is required.' }, { status: 400 });
    }

    const articles = readNews();
    const initialLength = articles.length;
    const filtered = articles.filter((a) => a.slug !== slug);

    if (filtered.length === initialLength) {
      return NextResponse.json({ error: 'Article not found.' }, { status: 404 });
    }

    if (writeNews(filtered)) {
      return NextResponse.json({ success: true, message: 'Article deleted successfully.' });
    } else {
      return NextResponse.json({ error: 'Failed to delete article.' }, { status: 500 });
    }
  } catch (error) {
    console.error('DELETE /api/news error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
