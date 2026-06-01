/* eslint-disable prettier/prettier */
import { CreateUserDto } from '@/users/dto/create-user.dto';
import { User } from '@/users/entity/user.entity';
import { IUserResponse } from '@/users/types/user.type';
import { HttpException, HttpStatus, Injectable, UnprocessableEntityException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {sign,} from "jsonwebtoken"
import {compare} from "bcrypt"
import { LoginUserDto } from '@/users/dto/login-user.dto';
import { UpdateUserDto } from '@/users/dto/update-user.dto';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly usersRepository: Repository<User>,
    ){}

    private selectUserByEmailOrUsernameQueryBuilder(email: string, username: string, toSelect:string[]){
        return this.usersRepository.createQueryBuilder('users')
            .select(toSelect)
            .where('users.email = :value', { value:email })
            .orWhere('users.username = :value', { value:username })
    }

    getAllUser(){
        return this.usersRepository.createQueryBuilder('users').select([
            "users.username", "users.email", "users.image", "users.bio", "users.id"
        ]).getMany()
    }
    async createUser(createUserDto: CreateUserDto): Promise<IUserResponse | User>{
        
        const existingUsers = await this.selectUserByEmailOrUsernameQueryBuilder(
            createUserDto.email, createUserDto.username, 
            ["users.email", "users.username", "users.id"]
        ).getMany();
    
        const errors: Record<"username" | "email", string[]> = {} as Record<"username" | "email", string[]>

        for(const existingUser of existingUsers){
            if(existingUser.email === createUserDto.email){
                errors["email"] = [`User with email of "${existingUser.email}" already exists.`]
            }
            if(existingUser.username === createUserDto.username){
                errors["username"] = [`User with username of "${existingUser.username}" already exists.`]
            }
        }

        if(Object.keys(errors).length > 0){
            throw new UnprocessableEntityException(errors)
        }

        const user = new User()
        
        user.email = createUserDto.email
        user.password = createUserDto.password
        user.username = createUserDto.username
        
        return this.generateResponse(await this.usersRepository.save(user), true)
    }

    private generateToken(user: User): string{
        return sign({
            id:user.id,
            //username:user.username,
            //email:user.email
        }, process.env.JWT_SECRET!)
    }

    generateResponse(user: User, generateToken: boolean): IUserResponse | User{
        delete user.password
        
        return generateToken ? {
            ...user,
            token:this.generateToken(user)
        } : user
    }

    async loginUser(loginUserDto: LoginUserDto){
        const user = await this.selectUserByEmailOrUsernameQueryBuilder(
            loginUserDto.usernameOrEmail, loginUserDto.usernameOrEmail,
            ["users.password", "users.username", "users.id", "users.email", "users.bio", "users.image"]
        ).getOne()

        //console.log(loginUserDto.password, user?.password)

        if(!user || !(await compare(loginUserDto.password, user.password!))) 
            throw new HttpException("Invalid login detail.", HttpStatus.UNAUTHORIZED)

        return this.generateResponse(user, true)
    }

    async findById(id: number){
        const user = await this.usersRepository.findOne({
            where:{id}
        })

        if(!user){
            throw new HttpException("User nt found", HttpStatus.NOT_FOUND)
        }
        return user
    }

    async updateUser(updateUserDto: UpdateUserDto, id: number){
        const user = await this.findById(id)
        Object.assign(user, updateUserDto)
        return await this.usersRepository.save(user)
    }
}
