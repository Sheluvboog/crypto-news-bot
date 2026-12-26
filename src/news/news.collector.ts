import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { NewsService } from '../news/news.service';
import { fetchChannel } from '../news/sources/rss.source';
import { NEWS_CHANNELS } from '../news/sources/channels';

@Injectable()
export class NewsCollector {
  private readonly logger = new Logger(NewsCollector.name);

  constructor(private readonly newsService: NewsService) {}

  @Cron('0 */10 * * * *')
  async run() {
    for (const channel of NEWS_CHANNELS) {
      try {
        const items = await fetchChannel(channel);
        const created = await this.newsService.saveNews(items);
        this.logger.log(`${channel.source} created: ${created}`);
      } catch (error) {
        this.logger.error(`${channel.source} error`, error);
      }
    }
  }
}
