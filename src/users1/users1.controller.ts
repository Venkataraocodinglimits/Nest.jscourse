import { Body, Controller, Get, Post } from '@nestjs/common';
import { Users1Service } from './users1.service';
import { CreateUserDto } from 'src/users2/dto/create-user.dto/create-user.dto';

@Controller('users1')
export class Users1Controller {
  constructor(private users1service:Users1Service){}
  private users2=[];

  @Post()
  userCreated(@Body() details:CreateUserDto){
    this.users1service.createUser(details);
    return{
      message:"user created successfully",
      details
    };
  }
  @Get()
  getUsers1(){
    return this.users1service.getUsers1();
  }
  
}
