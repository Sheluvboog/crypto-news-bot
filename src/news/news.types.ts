export interface NormalizedNews {
  title: string;
  guid: string;
  source: string;
  url: string;
  description?: string;
  imageUrl?: string;
  publishedAt: Date;
}

export interface NewsChannel {
  source: string;
  feedUrl: string;
}
