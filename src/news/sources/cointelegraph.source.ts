import Parser from 'rss-parser'
import { NormalizedNews } from '../news.types';

const SOURCE = 'cointelegraph';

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
