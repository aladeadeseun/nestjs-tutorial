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

        let isFollow = false

        if(currentUserId){
            const follow = await this.followRepository.findOne({
                where:{
                    followerId:currentUserId,
                    followingId:profile.id
                }
            })
            isFollow = !!follow
        }
        
        return {...this.getResponse(profile), following:isFollow}
    }

    async followProfile(currentUserId: number, usernameToFollow: string){
        const userToFollow = await this.usersRepository.findOne({
            where:{username:usernameToFollow}
        })

        if(!userToFollow) throw new NotFoundException("The user you are trying to follow cannot be found.")

        if(currentUserId === userToFollow.id) throw new BadRequestException("You cannot follow yourself.")

        const follow = await this.followRepository.findOne({
            where:{followerId:currentUserId, followingId:userToFollow.id}
        })

        if(!follow){
            const newFollow = new Follow()
            newFollow.followerId = currentUserId
            newFollow.followingId = userToFollow.id

            await this.followRepository.save(newFollow)
        }

        return {...this.getResponse(userToFollow), following:true}
    }

    async unfollowProfile(currentUserId: number, usernameToFollow: string){
        const userToUnFollow = await this.usersRepository.findOne({
            where:{username:usernameToFollow}
        })

        if(!userToUnFollow) throw new NotFoundException("The user you are trying to unfollow cannot be found.")

        if(currentUserId === userToUnFollow.id) throw new BadRequestException("You cannot unfollow yourself.")

        const follow = await this.followRepository.findOne({
            where:{followerId:currentUserId, followingId:userToUnFollow.id}
        })

        if(follow){
           await this.followRepository.delete({id:follow.id})
        }

        return {...this.getResponse(userToUnFollow), following:false}
    }
}
