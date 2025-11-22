import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentService {
  private students=[
    {id:1, name:"venkat", age:20, email:"venkat@gmail.com"},
    {id:2, name:"venky", age:30, email:"jyothi@gmail.com"}
  ];

  getAllStudents(){
    return this.students;
  }
  getStudentById(id:number){
  const byId=this.students.find((b)=>b.id===id);
    if(!byId) throw new NotFoundException("student not found");
    return byId;
  }
  //POST
  createStudent(data:{name:string, age:number, email:string}){
    const newbyId={
      id:Date.now(),
      ...data,
    };
    this.students.push(newbyId);
    return newbyId;
  }

  ////PUT
  UpdateStudent(id:number,data:{name:string, age:number, email:string}){
    const Index=this.students.findIndex((s)=>s.id===id);
    if(Index===-1){
      throw new NotFoundException("student Not Found");
    }
    this.students[Index]={id, ...data}
    return this.students[Index];
  }

  ///PATCH
  patchUpdate(id:number,data:Partial<{name:string, age:number, email:string}>){
    const byId=this.getStudentById(id);
    Object.assign(byId,data);
    return byId;
  }

  //Delete
  deleteStudent(id:number){
    const Index=this.students.findIndex((s)=>s.id===id);
    if(Index===-1){
      throw new NotFoundException("student not Found!!");
    }
    const deleted=this.students.splice(Index,1);
    return {mesaage:"student deleted", student:deleted[0]};
  }
}
