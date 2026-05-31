/* eslint-disable prettier/prettier */
import { CreateUserDto } from '@/users/dto/create-user.dto';
import { LoginUserDto } from '@/users/dto/login-user.dto';
import { UsersService } from '@/users/users.service';
import { Body, Controller, Post, UsePipes, ValidationPipe } from '@nestjs/common';

@Controller('users')
export class UsersController {
    
    constructor(private readonly userService: UsersService){}

    @Post() 
    @UsePipes(new ValidationPipe())
    createUser(@Body('user') createUser: CreateUserDto){
        return this.userService.createUser(createUser)
    }

    @Post("login")
    @UsePipes(new ValidationPipe())
    loginUser(@Body('login') loginUserDto:LoginUserDto){
        return this.userService.loginUser(loginUserDto)
    }
}
