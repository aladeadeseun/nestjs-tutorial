/* eslint-disable prettier/prettier */
import { CreateUserDto } from '@/users/dto/create-user.dto';
import { UsersService } from '@/users/users.service';
import { Body, Controller, Post } from '@nestjs/common';

@Controller('users')
export class UsersController {
    
    constructor(private readonly userService: UsersService){}

    @Post() 
    createUser(@Body('user') createUser: CreateUserDto){
        return this.userService.createUser(createUser)
    }
}
