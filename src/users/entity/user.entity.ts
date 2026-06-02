/* eslint-disable prettier/prettier */
import { BeforeInsert, BeforeUpdate, Column, Entity, JoinTable, ManyToMany, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { hash } from "bcrypt"
import { Article } from "../../articles/entity/article.entity";

@Entity({name:"users"})
export class User{
    @PrimaryGeneratedColumn({unsigned:true,type:"int"})
    readonly id!:number

    @Column({length:100})
    email!:string

    @Column({length:100, nullable:true})
    image!: string

    @Column()
    password?:string

    @Column({default:''})
    bio!:string

    @Column()
    username!:string

    @OneToMany(() => Article, (article) => article.author)
    articles!:Article[]
    
    @ManyToMany(() => Article)
    @JoinTable()
    favorites!:Article[]

    @BeforeInsert()
    @BeforeUpdate()
    async hasPassword(){
        if(this.password){
            //const salt = await bcrypt.genSalt(10)
            this.password = await hash(this.password.trim(), 10)
        }
    }
}