/* eslint-disable prettier/prettier */
import { BeforeInsert, BeforeUpdate, Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import * as bcrypt from "bcrypt"

@Entity({name:"users"})
export class User{
    @PrimaryGeneratedColumn({unsigned:true,type:"int"})
    readonly id!:number

    @Column({length:100})
    email!:string

    @Column({length:100, nullable:true})
    image!: string

    @Column()
    password!:string

    @Column({default:''})
    bio!:string

    @Column()
    username!:string

    @BeforeInsert()
    @BeforeUpdate()
    async hasPassword(){
        if(this.password){
            //const salt = await bcrypt.genSalt(10)
            this.password = await bcrypt.hash(this.password, 10)
        }
    }
}