/* eslint-disable prettier/prettier */
import { AuthRequest } from "@/type/expressRequest.interface";
import { CanActivate, ExecutionContext, HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { Observable } from "rxjs";

@Injectable()
export class AuthGuard implements CanActivate{
    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const request = context.switchToHttp().getRequest<AuthRequest>()
        if(request.user) return true
        throw new HttpException("Not Authorized", HttpStatus.UNAUTHORIZED)
    }
}