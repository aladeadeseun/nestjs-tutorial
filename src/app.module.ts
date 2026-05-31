/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { AppController } from '@/app.controller';
import { AppService } from '@/app.service';
import { ProfilesModule } from '@/profiles/profiles.module';
import { TagsModule } from '@/tags/tags.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { ormConfig } from '@/ormconfig';
import { ConfigModule } from '@nestjs/config';

@Module({
	imports: [
		ConfigModule.forRoot({isGlobal:true}),
		TypeOrmModule.forRoot(ormConfig),
		ProfilesModule,
		TagsModule, UsersModule
	],
	controllers: [AppController],
	providers: [AppService],
})
export class AppModule {
}
