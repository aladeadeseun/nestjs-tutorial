/* eslint-disable prettier/prettier */
import { User } from "@/users/entity/user.entity";

export type IUser = Omit<User, "hasPassword">;

export type IUserResponse = IUser & { token:string };