/* eslint-disable prettier/prettier */
import { Follow } from '@/profile/entity/follow.entity';
import { User } from '@/users/entity/user.entity';
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class ProfileService {
    constructor(
        @InjectRepository(User)
        private readonly usersRepository:Repository<User>,
        @InjectRepository(Follow)
        private readonly followRepository:Repository<Follow>
    ){}

    private getResponse(profile: User){
        
        delete profile.password
        delete (profile as any).email

        return profile
    }

    async getProfile(currentUserId: number | null, profileUsername: string){

        const profile = await this.usersRepository.findOne({
            where:{username:profileUsername}
        })
        
        if(!profile) throw new NotFoundException("Profile not found")
        
        return {...this.getResponse(profile), following:false}
    }

    async followProfile(currentUserId: number, usernameToFollow: string){
        const userToFollow = await this.usersRepository.findOne({
            where:{username:usernameToFollow}
        })

        if(!userToFollow) throw new NotFoundException("The user you are trying to follow cannot be found.")

        if(currentUserId === userToFollow.id) throw new BadRequestException("You cannot follow yourself.")

        let follow = await this.followRepository.findOne({
            where:{followerId:currentUserId, followingId:userToFollow.id}
        })

        if(!follow){
            const newFollow = new Follow()
            newFollow.followerId = currentUserId
            newFollow.followingId = userToFollow.id

           follow = await this.followRepository.save(newFollow)
        }

        return {...this.getResponse(userToFollow), following:true}
    }
}
