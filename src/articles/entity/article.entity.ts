/* eslint-disable prettier/prettier */
import { User } from "../../users/entity/user.entity";
import { BeforeUpdate, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({name:"articles"})
export class Article{
    @PrimaryGeneratedColumn({type:"integer", unsigned:true})
    id!:number

    @Column()
    slug!:string

    @Column({default:''})
    description!:string

    @Column()
    title!:string

    @Column({type:"text"})
    body!:string

    @Column('simple-array')
    tagList!: string[]

    // @CreateDateColumn({ type: 'timestamp' })
    // createdAt!: Date

    // @UpdateDateColumn({type:'timestamp'})
    // updatedAt!:Date
    @Column({ type:"timestamp", default: () => 'CURRENT_TIMESTAMP'})
    createdAt!: Date

    @Column({ type:"timestamp", default: () => 'CURRENT_TIMESTAMP'})
    updatedAt!: Date

    @Column({default:0, type:"integer", unsigned:true})
    favouriteCount!: number

    @Column({type:"integer", unsigned:true})
    authorId!:number

    //@ManyToOne(() => User, (user) => user.articles, {eager:true})
    @ManyToOne(() => User, (user) => user.articles)
    @JoinColumn({ name :"authorId" })
    author!:User

    @BeforeUpdate()
    updateTimestamp(){
        this.updatedAt = new Date()
    }
}