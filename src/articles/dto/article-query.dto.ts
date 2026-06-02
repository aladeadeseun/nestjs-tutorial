/* eslint-disable prettier/prettier */
import { IsNumberString, IsOptional, IsString } from "class-validator"

export class ArticleQueryDto{
    @IsOptional()
    @IsString()
    author?:string
    @IsOptional()
    @IsString()
    tag?:string
    @IsOptional()
    @IsNumberString()
    limit?:number
    @IsOptional()
    @IsNumberString()
    offset?:number
    @IsOptional()
    @IsString()
    favorated?:string
}