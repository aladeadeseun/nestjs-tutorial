/* eslint-disable prettier/prettier */
import { Controller, Get, Param } from '@nestjs/common';
import { ProfileService } from '@/profile/profile.service';
import { User } from '@/users/decorator/user.decorator';

@Controller('profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get(":username")
  async getProfile(@User("id") currentUserId:number | null, @Param("username") profileUsername: string){
    return this.profileService.getProfile(currentUserId, profileUsername)
  }
}
