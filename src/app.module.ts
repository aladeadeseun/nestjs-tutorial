/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { AppController } from '@/app.controller';
import { AppService } from '@/app.service';
import { TagsModule } from '@/tags/tags.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { ormConfig } from '@/ormconfig';
import { ConfigModule } from '@nestjs/config';
import { ArticlesModule } from './articles/articles.module';
import { ProfileModule } from './profile/profile.module';

@Module({
	imports: [
		ConfigModule.forRoot({isGlobal:true}),
		TypeOrmModule.forRoot(ormConfig),
		TagsModule, UsersModule, ArticlesModule, ProfileModule
	],
	controllers: [AppController],
	providers: [AppService],
})
export class AppModule {
}
