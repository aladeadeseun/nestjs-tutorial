/* eslint-disable prettier/prettier */
import { CreateArticleDto } from "@/articles/dto/create-article.dto";
import { Article } from "@/articles/entity/article.entity";
import { User } from "@/users/entity/user.entity";
import slugify from "slugify"

import { BadRequestException, HttpException, HttpStatus, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { UpdateArticleDto } from "@/articles/dto/update-article.dto";
import { ArticleQueryDto } from "@/articles/dto/article-query.dto";
import { Follow } from "@/profile/entity/follow.entity";

@Injectable()
export class ArticlesService {
    constructor(
        @InjectRepository(Article)
        private readonly articlesRepository: Repository<Article>,
        @InjectRepository(User)
        private readonly usersRepository: Repository<User>,
        @InjectRepository(Follow)
        private readonly followsRepository: Repository<Follow>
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

    async findAll(query: ArticleQueryDto, currentUserId?:number){
        
        const queryBuilder = this.articlesRepository.createQueryBuilder('articles').leftJoinAndSelect('articles.author', 'author')

        if(query.tag){
            queryBuilder.andWhere('articles.tagList LIKE :tag', {
                tag:`%${query.tag}`
            })
        }

        if(query.author){

            const author = await this.usersRepository.findOne({
                where:{
                    username:query.author
                }
            })
            
            if(!author) return {articles: [], articlesCount: 0}

            queryBuilder.andWhere('articles.authorId = :id', {
                id:author?.id
            })
        }

        if(query.favorated){
            const author = await this.usersRepository.findOne({
                where:{
                    username:query.favorated
                },
                relations:{favorites:true}
            })
            
            if(!author || author.favorites.length < 1) return {articles: [], articlesCount: 0}

            const favoriteIds = author.favorites.map(article=>article.id)

            //favoriteIds.map(fIds=>({"articles.authorId":fIds}))
            //queryBuilder.andWhereInIds(favoriteIds)

            queryBuilder.andWhere('articles.id IN (:ids)', {
                ids:favoriteIds
            })
        }

        queryBuilder.orderBy('articles.createdAt', 'DESC')

        const articlesCount = await queryBuilder.getCount()

        if(query.limit){
            queryBuilder.limit(query.limit)
        }

        if(query.offset){
            queryBuilder.offset(query.offset)
        }

        let userFavoriteIds: number[] = []

        if(currentUserId){
            const currentUser = await this.usersRepository.findOne({
                where:{id:currentUserId},
                relations:{favorites:true}
            })

            userFavoriteIds = (currentUser?.favorites ?? []).map(article=>article.id)
        }

        return {
            articles: (await queryBuilder.getMany()).map(article=>{
                (article as any).favorated = userFavoriteIds.includes(article.id)
                return article
            }),
            articlesCount,
        }
    }

    async getFeed(currentUserId: number, query:ArticleQueryDto){
        
        const followingIds = (await this.followsRepository.find({
            where:{followerId:currentUserId}
        })).map(follow=>follow.followingId)

        if(followingIds.length < 1){
            return {articles:[], articlesCount:0}
        }

        const queryBuilder = this.articlesRepository.createQueryBuilder("articles")
            .leftJoinAndSelect('articles.author', 'author')

        queryBuilder.andWhere("articles.authorId IN (:ids)", {ids:followingIds})



        const articlesCount = await queryBuilder.getCount()

        if(query.limit){
            queryBuilder.limit(query.limit)
        }

        if(query.offset){
            queryBuilder.offset(query.offset)
        }

        return {
            articlesCount,
            articles:(await queryBuilder.getMany()).map(article=>{
                delete article.author?.password
                delete (article.author as any).email
                return article
            })
        }
    }

    async addToFavoriteArticle(currentUserId: number, slug: string){
        const user = await this.usersRepository.findOne({
            where:{id:currentUserId}, relations:{favorites:true}
        })

        if(!user)
            throw new NotFoundException("User not found!")

        
        const currentArticle = await this.articlesRepository.findOne({where:{slug}})

        if(!currentArticle){
            throw new NotFoundException("Article not found")
        }

        const isNotFavorite = !user.favorites.find((article)=>(article.slug === currentArticle.slug))

        if(isNotFavorite){
            currentArticle.favouriteCount++
            user.favorites.push(currentArticle)
            await this.usersRepository.save(user)
            await this.articlesRepository.save(currentArticle)
        }

        return currentArticle
    }

    async removeFavoriteArticle(currentUserId: number, slug: string){
        const user = await this.usersRepository.findOne({
            where:{id:currentUserId}, relations:{favorites:true}
        })

        if(!user)
            throw new NotFoundException("User not found!")

        const currentArticle = await this.articlesRepository.findOne({where:{slug}})

        if(!currentArticle){
            throw new NotFoundException("Article not found")
        }

        const favoriteArticleIndex = user.favorites.findIndex((article)=>(article.slug === currentArticle.slug))

        if(favoriteArticleIndex > -1){
            currentArticle.favouriteCount--
            user.favorites.splice(favoriteArticleIndex, 1)
            await this.usersRepository.save(user)
            await this.articlesRepository.save(currentArticle)
        }

        return currentArticle
    }
}
