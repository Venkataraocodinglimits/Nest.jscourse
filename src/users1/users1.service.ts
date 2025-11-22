import { Injectable } from '@nestjs/common';
import { CreateUserDto } from 'src/users2/dto/create-user.dto/create-user.dto';

@Injectable()
export class Users1Service {
   private users2:CreateUserDto[]=[];
  
   createUser(service:CreateUserDto){
    this.users2.push(service);
    return service;
   }
   getUsers1(){
    return this.users2;
   }
}
