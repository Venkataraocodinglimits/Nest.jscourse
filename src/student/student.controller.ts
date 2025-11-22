import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
import { StudentService } from './student.service';

@Controller('student')
export class StudentController {
  constructor(private studentService:StudentService){

  }
  @Get()
  getAll(){
    return this.studentService.getAllStudents();
  }
  @Get(':id')
  getId(@Param('id') id:string){
    return this.studentService.getStudentById(Number(id));
  }

  @Post()
  post(@Body() body:{name:string, age:number, email:string}){
    return this.studentService.createStudent(body);
  }
  @Patch(':id')
  patch(@Param('id') id:string, @Body() body:Partial<{name:string, age:number, email:string}>){
    return this.studentService.patchUpdate(Number(id),body);
  }
  @Put(':id')
  put(@Param('id') id:string, @Body() body:{name:string, age:number, email:string}){
    return this.studentService.UpdateStudent(Number(id),body);
  }
  @Delete(":id")
  remove(@Param('id') id:string){
    return this.studentService.deleteStudent(Number(id));
  }
}
