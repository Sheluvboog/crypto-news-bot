import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { NormalizedNews } from './news.types';

@Injectable()
export class NewsService {
  constructor(private readonly prisma: PrismaService) {}

  async saveNews(newsItems: NormalizedNews[]): Promise<number> {
    const result = await this.prisma.newsItem.createMany({
      data: newsItems,
      skipDuplicates: true,
    });
    return result.count;
  }
}
