/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TagsController } from '@/tags/tags.controller';
import { TagsService } from '@/tags/tags.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tag } from '@/tags/tag.entity';



@Module({
  controllers: [TagsController],
  providers: [TagsService],
  imports:[TypeOrmModule.forFeature([Tag])]
})
export class TagsModule {}
