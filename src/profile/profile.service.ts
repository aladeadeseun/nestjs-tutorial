/* eslint-disable prettier/prettier */
import { User } from '@/users/entity/user.entity';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class ProfileService {
    constructor(
        @InjectRepository(User)
        private readonly usersRepository:Repository<User>
    ){}

    async getProfile(currentUserId: number | null, profileUsername: string){

        const profile = await this.usersRepository.findOne({
            where:{username:profileUsername}
        })
        
        if(!profile) throw new NotFoundException("Profile not found")
        
        delete profile?.password
        delete (profile as any)?.email

        return {...profile, following:false}
    }
}
