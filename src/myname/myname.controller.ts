import { Body, Controller, Post } from '@nestjs/common';
import { UppercasePipe } from 'src/commom/pipes/uppercase/uppercase.pipe';

@Controller('myname')
export class MynameController {
  @Post('name')
  transformer(@Body('name', new UppercasePipe())name:string){
    return (`my name ${name}`);
  }
}
