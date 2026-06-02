/* eslint-disable prettier/prettier */
import { Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ProfileService } from '@/profile/profile.service';
import { User } from '@/users/decorator/user.decorator';
import { AuthGuard } from '@/users/guards/auth.guards';

@Controller('profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get(":username")
  async getProfile(@User("id") currentUserId:number | null, @Param("username") profileUsername: string){
    return this.profileService.getProfile(currentUserId, profileUsername)
  }

  @Post(":username/follow")
  @UseGuards(AuthGuard)
  followProfile(@User('id') currentUserId: number, @Param('username') usernameToFollow: string){
    return this.profileService.followProfile(currentUserId, usernameToFollow)
  }

  @Delete(":username/follow")
  @UseGuards(AuthGuard)
  unfollowProfile(@User('id') currentUserId: number, @Param('username') usernameToUnfollow: string){
    return this.profileService.unfollowProfile(currentUserId, usernameToUnfollow)
  }
}
