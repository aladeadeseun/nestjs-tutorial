import { Module } from "@nestjs/common";
import { ArticlesController } from "@/articles/articles.controller";
import { ArticlesService } from "@/articles/articles.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Article } from "@/articles/entity/article.entity";
import { User } from "@/users/entity/user.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Article, User])],
  controllers: [ArticlesController],
  providers: [ArticlesService],
})
export class ArticlesModule {}
