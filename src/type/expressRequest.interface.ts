/* eslint-disable prettier/prettier */
import { IUser } from "@/users/types/user.type";
import { Request } from "express";

export interface AuthRequest extends Request{
    user?:IUser | null
}