import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from './prisma.service';
import { UserService } from './user.service';
import { NewsService } from './news/news.service';
import { ScheduleModule } from '@nestjs/schedule';
import { NewsCollector } from './news/news.collector';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), ScheduleModule.forRoot()],
  controllers: [AppController],
  providers: [
    AppService,
    PrismaService,
    UserService,
    NewsService,
    NewsCollector,
    AuthModule,
  ],
})
export class AppModule {}
