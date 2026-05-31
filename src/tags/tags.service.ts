/* eslint-disable prettier/prettier */
import { Tag } from '@/tags/tag.entity';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class TagsService {
    constructor(
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        @InjectRepository(Tag)
        private readonly tagsRepository: Repository<Tag>,
    ){}
    getAll(): Promise<Tag[]>{
        return this.tagsRepository.find()
    }
}
