/* eslint-disable prettier/prettier */
import { CreateUserDto } from '@/users/dto/create-user.dto';
import { User } from '@/users/entity/user.entity';
import { IUserResponse } from '@/users/types/user.type';
import { Injectable, UnprocessableEntityException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {sign,} from "jsonwebtoken"

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly usersRepository: Repository<User>,
    ){}
    async createUser(createUser: CreateUserDto): Promise<IUserResponse>{
        
        const existingUsers = await this.usersRepository.createQueryBuilder('users')
            .select(["users.email", "users.username", "users.id"])
            .where('users.email = :value', { value:createUser.email })
            .orWhere('users.username = :value', { value:createUser.username })
            .getMany();
    
        const errors: Record<"username" | "email", string[]> = {} as Record<"username" | "email", string[]>

        for(const existingUser of existingUsers){
            if(existingUser.email === createUser.email){
                errors["email"] = [`User with email of "${existingUser.email}" already exists.`]
            }
            if(existingUser.username === createUser.username){
                errors["username"] = [`User with username of "${existingUser.username}" already exists.`]
            }
        }

        if(Object.keys(errors).length > 0){
            throw new UnprocessableEntityException(errors)
        }

        const user = new User()
        
        user.email = createUser.email
        user.password = createUser.password
        user.username = createUser.username
        
        return this.generateResponse(await this.usersRepository.save(user))
    }

    generateToken(user: User): string{
        return sign({
            id:user.id,
            username:user.username,
            email:user.email
        }, process.env.JWT_SECRET!)
    }

    generateResponse(user: User): IUserResponse{
        return {
            ...user,
            token:this.generateToken(user)
        }
    }
}
