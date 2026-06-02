/* eslint-disable prettier/prettier */

import { Module } from '@nestjs/common';
import { ProfileService } from '@/profile/profile.service';
import { ProfileController } from '@/profile/profile.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '@/users/entity/user.entity';

@Module({
  imports:[TypeOrmModule.forFeature([User])],
  controllers: [ProfileController],
  providers: [ProfileService],
})
export class ProfileModule {}
