import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from './prisma.service';
import { UserService } from './user.service';
import { NewsService } from './news/news.service';
import { ScheduleModule } from '@nestjs/schedule';
import { NewsCollector } from './news/news.collector';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), ScheduleModule.forRoot()],
  controllers: [AppController],
  providers: [
    AppService,
    PrismaService,
    UserService,
    NewsService,
    NewsCollector,
  ],
})
export class AppModule {}
