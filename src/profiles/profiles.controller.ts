/* eslint-disable prettier/prettier */
import { 
	Body, Controller, Delete, 
	Get, HttpCode, HttpStatus, 
	Param, Post, Put, Query 
} from '@nestjs/common';
import { CreateProfileDto } from "./dto/create-profile.js"
import { ProfilesService } from './profiles.service.js';
@Controller('profiles')
export class ProfilesController {

	constructor(private readonly profileService:ProfilesService){}

	//GET /profiles
	@Get()
	findAll(@Query() query:{age:number, location:string}){
		//return [query];
		console.log(query)
		return this.profileService.findAll()
	}

	//GET /profiles/:id
	@Get(":id")
	findOne(@Param("id") id: string){
		//return [id]
		return this.profileService.findOne(id)
	}

	//POST /prfiles
	@Post()
	create(@Body() body: CreateProfileDto){
		return {success:true, data:this.profileService.create(body)}
	}

	@Put(":id")
	update(@Body() updateProfile: CreateProfileDto, @Param("id") id:string){
		return {
			success:true, 
			data:this.profileService.update(updateProfile, id)
		}
	}

	@Delete(":id")
	@HttpCode(HttpStatus.NO_CONTENT)
	delete(@Param("id") id:string){
		return {
			success:true,
			data:this.profileService.delete(id)
		}
		//{id}
	}
}
