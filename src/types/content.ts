export interface Metric { value: string; label: string; }
export interface Project {
  id: number; title: string; description: string; image: string; imageAlt: string;
  industry: string; type: string; complexity: string; technologies: string[];
  metrics: Metric[]; year: string; featured?: boolean; isNew?: boolean; liveUrl?: string;
}
export interface SelectOption { value: string; label: string; disabled?: boolean; description?: string; }
export interface ArticleSection { heading: string; paragraphs: string[]; code?: string; checklist?: string[]; }
export interface Article {
  id: number; slug: string; title: string; excerpt: string; image: string; imageAlt: string;
  category: string; difficulty: string; readTime: number; author: string; date: string;
  tags: string[]; featured?: boolean; sections: ArticleSection[];
  sources: { title: string; url: string }[];
}
export interface Resource {
  id: number; title: string; description: string; icon: string; type: string;
  format: 'pdf' | 'zip'; fileName: string; bytes: number; size: string;
}
export interface DownloadState { loading?: boolean; message?: string; error?: boolean; }
