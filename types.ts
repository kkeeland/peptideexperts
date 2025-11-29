export interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  imageUrl?: string;
  tags: string[];
  
  // SEO & Admin Fields
  targetKeyword: string;
  seoScore: number;
  status: 'draft' | 'published';
}

export interface Category {
  id: string;
  name: string;
  count: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface GeneratedContent {
  title: string;
  content: string;
  excerpt: string;
  seoScore: number;
  tags: string[];
}

export interface SeoAnalysis {
  score: number;
  suggestions: string[];
}