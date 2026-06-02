/* eslint-disable prettier/prettier */

import { Module } from '@nestjs/common';
import { ProfileService } from '@/profile/profile.service';
import { ProfileController } from '@/profile/profile.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '@/users/entity/user.entity';
import { Follow } from '@/profile/entity/follow.entity';

@Module({
  imports:[TypeOrmModule.forFeature([User, Follow])],
  controllers: [ProfileController],
  providers: [ProfileService],
})
export class ProfileModule {}
