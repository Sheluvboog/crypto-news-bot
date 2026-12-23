import Parser from 'rss-parser';
import { NormalizedNews } from '../news.types';

const SOURCE = 'cointelegraph';
const FEED_URL = 'https://cointelegraph.com/rss';

export function toNormalizedNews(raw: Parser.Item): NormalizedNews | null {
  if (!raw.title || !raw.guid || !raw.link || !raw.isoDate) {
    return null;
  }
  return {
    title: raw.title,
    guid: raw.guid,
    source: SOURCE,
    url: raw.link,
    description: raw.content,
    imageUrl: raw.enclosure?.url,
    publishedAt: new Date(raw.isoDate),
  };
}

export async function fetchCointelegraph(): Promise<NormalizedNews[]> {
  const parser = new Parser();
  const feed = await parser.parseURL(FEED_URL);
  const result: NormalizedNews[] = [];
  for (const item of feed.items) {
    const element = toNormalizedNews(item);
    if (element) {
      result.push(element);
    }
  }
  return result;
}
