import { Module } from "@nestjs/common";
import { ArticlesController } from "@/articles/articles.controller";
import { ArticlesService } from "@/articles/articles.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Article } from "@/articles/entity/article.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Article])],
  controllers: [ArticlesController],
  providers: [ArticlesService],
})
export class ArticlesModule {}
