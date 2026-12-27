import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { ConfigModule } from '@nestjs/config';
import { NewsService } from './news/news.service';
import { ScheduleModule } from '@nestjs/schedule';
import { NewsCollector } from './news/news.collector';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma.module';
import { UserModule } from './user.module';
import { AppService } from './app.service';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), ScheduleModule.forRoot(), AuthModule,PrismaModule,UserModule],
  controllers: [AppController],
  providers: [
    AppService,
    NewsService,
    NewsCollector,
  ],
})
export class AppModule {}
