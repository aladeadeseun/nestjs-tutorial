/* eslint-disable prettier/prettier */
import { ArticlesService } from "@/articles/articles.service";
import { ArticleFeedQueryDto } from "@/articles/dto/article-feed-query.dto";
import { ArticleQueryDto } from "@/articles/dto/article-query.dto";
import { CreateArticleDto } from "@/articles/dto/create-article.dto";
import { UpdateArticleDto } from "@/articles/dto/update-article.dto";
import { User } from "@/users/decorator/user.decorator";
import {User as UserEntity} from "@/users/entity/user.entity"
import { AuthGuard } from "@/users/guards/auth.guards";
import { Body, Controller, Delete, Get, Param, Post, Put, Query, UseGuards, UsePipes, ValidationPipe } from "@nestjs/common";

@Controller("articles")
export class ArticlesController {
    constructor(private readonly articleService: ArticlesService){}

    @Post()
    @UseGuards(AuthGuard)
    @UsePipes(new ValidationPipe())
    createArticle(@Body('article') createArticleDto:CreateArticleDto, @User() user:UserEntity){
        return this.articleService.createArticle(user, createArticleDto) 
    }

    @Get()
    @UsePipes(new ValidationPipe())
    fetchArticle(@Query() query:ArticleQueryDto, @User('id') currentUserId?: number){
        return this.articleService.findAll(query, currentUserId)
    }

    @Get('feeds')
    @UseGuards(AuthGuard)
    getUserFeed(@User('id') currentUserId: number, @Query() query:ArticleFeedQueryDto){
        return this.articleService.getFeed(currentUserId, query)
    }

    @Get(":slug")
    getArticle(@Param("slug") slug: string){
        console.log({slug})
        return this.articleService.getOneArticleBySlug(slug)
    }

    @Delete(":slug")
    @UseGuards(AuthGuard)
    async deleteArticle(@Param('slug') slug: string, @User("id") userId:number){
        return this.articleService.deleteOneArticleBySlug(slug, userId)
    }

    @Put(":slug")
    @UsePipes(new ValidationPipe())
    @UseGuards(AuthGuard)
    updateArticle(
        @Body('article') updateArticleDto: UpdateArticleDto, 
        @Param('slug') slug:string, 
        @User('id') currentUserId: number
    ){
        return this.articleService.updateArticleBySlug(updateArticleDto, slug, currentUserId)
    }

    @Put(":slug/favorite")
    @UseGuards(AuthGuard)
    addFavorite(
        @User("id") userId: number,
        @Param("slug") slug: string
    ){
        return this.articleService.addToFavoriteArticle(userId, slug)
    }

    @Delete(":slug/favorite")
    @UseGuards(AuthGuard)
    removeFavorite(
        @User('id') currentUserId: number,
        @Param('slug') slug: string
    ){
        return this.articleService.removeFavoriteArticle(currentUserId, slug)
    }
}
