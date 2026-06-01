/* eslint-disable prettier/prettier */
import type { AuthRequest } from '@/type/expressRequest.interface';
import { CreateUserDto } from '@/users/dto/create-user.dto';
import { LoginUserDto } from '@/users/dto/login-user.dto';
import { UsersService } from '@/users/users.service';
import { Body, Controller, Get, Post, Req, UsePipes, ValidationPipe } from '@nestjs/common';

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
    getCurrentUser(@Req() request:AuthRequest){
        //return `Get Current User`
        if(request.user){
            delete request.user
            return request.user
        }
        return request.user 
    }
}
