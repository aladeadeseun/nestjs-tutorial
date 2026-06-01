/* eslint-disable prettier/prettier */
import { AuthRequest } from "@/type/expressRequest.interface";
import { UsersService } from "@/users/users.service";
import { Injectable, NestMiddleware } from "@nestjs/common";
import { NextFunction, Request, Response } from "express";
import { verify } from "jsonwebtoken";

@Injectable()
export class AuthMiddleware implements NestMiddleware{
    constructor(private readonly userService: UsersService){}

    async use(req: AuthRequest, res:Response, next:NextFunction){
        if(req.headers.authorization){
            const token = req.headers.authorization.split(" ")[1]
            if(token){
                try{
                    const payload = verify(token, process.env.JWT_SECRET!) as {id:number}
                    req.user = await this.userService.findById(payload.id)
                }
                catch{
                    req.user = null
                }
            }
        }  else {
            req.user = null
        }
        next()
    }
}