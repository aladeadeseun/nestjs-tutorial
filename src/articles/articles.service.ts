/* eslint-disable prettier/prettier */
import { CreateArticleDto } from "@/articles/dto/create-article.dto";
import { Article } from "@/articles/entity/article.entity";
import { User } from "@/users/entity/user.entity";
import slugify from "slugify"

import { BadRequestException, HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { UpdateArticleDto } from "@/articles/dto/update-article.dto";

@Injectable()
export class ArticlesService {
    constructor(
        @InjectRepository(Article)
        private readonly articlesRepository: Repository<Article>,
    ){}

    private generateSlug(title: string){
        const id = Date.now().toString(36) + Math.random().toString(36).slice(2)
        return `${slugify(title, {lower:true})}-${id}`
    }

    createArticle(user: User, createArticleDto: CreateArticleDto){
        const article = new Article()

        Object.assign(article, createArticleDto)

        article.author = user

        if(!article.tagList){
            article.tagList = []
        }

        article.slug = this.generateSlug(article.title)

        return this.articlesRepository.save(article)
    }

    async getArticleBySlugHelper(slug: string){
        const article = await this.articlesRepository.findOne({where:{slug}})

        if(!article) throw new HttpException("Article not found.", HttpStatus.NOT_FOUND)
        
        return article
    }

    async getOneArticleBySlug(slug: string){
        return this.getArticleBySlugHelper(slug)
    }

    async deleteOneArticleBySlug(slug: string, userId: number){
        const article = await this.getArticleBySlugHelper(slug)

        if(article.authorId !== userId) throw new BadRequestException("You are not authorized to perform this action.")

        return await this.articlesRepository.delete({id:article.id})
    }

    async updateArticleBySlug(updateArticleDto: UpdateArticleDto, slug: string, userId: number){
        const article = await this.getArticleBySlugHelper(slug)

        article.slug = this.generateSlug(updateArticleDto.title)

        if(article.authorId !== userId) 
            throw new BadRequestException("You are not authorized to perform this action.")

        Object.assign(article, updateArticleDto)

        return this.articlesRepository.save(article)
    }
}
