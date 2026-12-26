import { NewsChannel } from '../news.types';

export const NEWS_CHANNELS: NewsChannel[] = [
  { source: 'cointelegraph', feedUrl: 'https://cointelegraph.com/rss' },
  {
    source: 'coindesk',
    feedUrl: 'https://www.coindesk.com/arc/outboundfeeds/rss/?outputType=xml',
  },
  {
    source: 'decrypt',
    feedUrl: 'https://decrypt.co/feed',
  },
];
