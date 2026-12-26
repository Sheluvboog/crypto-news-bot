import Parser from 'rss-parser';
import { NewsChannel, NormalizedNews } from '../news.types';

export function toNormalizedNews(
  raw: Parser.Item,
  source: string,
): NormalizedNews | null {
  if (!raw.title || !raw.guid || !raw.link || !raw.isoDate) {
    return null;
  }
  return {
    title: raw.title,
    guid: raw.guid,
    source,
    url: raw.link,
    description: raw.content,
    imageUrl: raw.enclosure?.url,
    publishedAt: new Date(raw.isoDate),
  };
}

export async function fetchChannel(
  channel: NewsChannel,
): Promise<NormalizedNews[]> {
  const parser = new Parser();
  const feed = await parser.parseURL(channel.feedUrl);
  const result: NormalizedNews[] = [];
  for (const item of feed.items) {
    const element = toNormalizedNews(item, channel.source);
    if (element) {
      result.push(element);
    }
  }
  return result;
}
