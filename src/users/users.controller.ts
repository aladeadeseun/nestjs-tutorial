/* eslint-disable prettier/prettier */
import { User } from '@/users/decorator/user.decorator';
import { CreateUserDto } from '@/users/dto/create-user.dto';
import { LoginUserDto } from '@/users/dto/login-user.dto';
import { IUser } from '@/users/types/user.type';
import { UsersService } from '@/users/users.service';
import { Body, Controller, Get, Post, UsePipes, ValidationPipe } from '@nestjs/common';

@Controller()
export class UsersController {
    
    constructor(private readonly userService: UsersService){}

    @Post('users') 
    @UsePipes(new ValidationPipe())
    createUser(@Body('user') createUser: CreateUserDto){
        return this.userService.createUser(createUser)
    }

    @Post("users/login")
    @UsePipes(new ValidationPipe())
    loginUser(@Body('login') loginUserDto:LoginUserDto){
        return this.userService.loginUser(loginUserDto)
    }

    @Get('users')
    getCurrentUser(@User() user: IUser | null){
        //return `Get Current User`
        if(user){
            delete user.password
        }
        return user
    }
}
