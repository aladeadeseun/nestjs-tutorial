/* eslint-disable prettier/prettier */
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({name:"follows"})
export class Follow{
    @PrimaryGeneratedColumn({type:"integer"})
    id!:number

    @Column({type:"integer"})
    followerId!: number

    @Column({type:"integer"})
    followingId!: number
}