/* eslint-disable prettier/prettier */
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({name:"tags"})
export class Tag{
    @PrimaryGeneratedColumn({unsigned:true,type:"int"})
    readonly id!:number

    @Column()
    readonly name!:string

    @CreateDateColumn({ type: 'timestamp' })
    createdAt!: Date
}