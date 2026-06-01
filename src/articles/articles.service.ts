/* eslint-disable prettier/prettier */
import { CreateArticleDto } from "@/articles/dto/create-article.dto";
import { Article } from "@/articles/entity/article.entity";
import { User } from "@/users/entity/user.entity";
import slugify from "slugify"

import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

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

    async getOneArticleBySlug(slug: string){
        const article = await this.articlesRepository.findOne({where:{slug}})

        if(!article) throw new HttpException("Article not found.", HttpStatus.NOT_FOUND)
        
        return article
    }
}
