/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile';

@Injectable()
export class ProfilesService {
    private profiles = [
        {
            id:"1",
            name:"Brianna Watts",
            description:"s simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library, took a 1914 Cicero translation and scrambled it to make dummy text",
        },
        {
            id:"2",
            name:"Jasper Quinn",
            description:"It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing",
        },
        {
            id:"3",
            name:"Leo Park",
            description:"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text.",
        }
    ]

    findAll(){
        return this.profiles
    }

    findOne(id:string){
        const profile = this.profiles.find(p=>(p.id===id))

        if(!profile){
            //throw new HttpException("Not Found", HttpStatus.NOT_FOUND)
            throw new NotFoundException("Not Found")
        }
        return profile
    }

    create(data:CreateProfileDto){
        const toSave = {id:(this.profiles.length + 1).toString(), ...data}
        this.profiles.push(toSave)
        return toSave
    }

    update(data: CreateProfileDto, id: string){
        const profile = this.findOne(id)
        profile.description = data.description
        profile.name = data.name

        this.profiles = this.profiles.map(
            (p=>(p.id === profile.id ? profile : p))
        )
        return profile
    }

    delete(id: string){
        const matchProfile = this.findOne(id)
        this.profiles = this.profiles.filter(p=>(p.id !== id))
        return matchProfile
    }
}
