/* eslint-disable prettier/prettier */
import { IsNotEmpty, IsString } from "class-validator"

export class LoginUserDto{
    @IsString()
    @IsNotEmpty()
    readonly usernameOrEmail!:string

    @IsString()
    @IsNotEmpty()
    readonly password!:string
}