/* eslint-disable prettier/prettier */
import { IsNumberString, IsOptional } from "class-validator"

export class ArticleFeedQueryDto{
    @IsOptional()
    @IsNumberString()
    limit?:number
    @IsOptional()
    @IsNumberString()
    offset?:number
}