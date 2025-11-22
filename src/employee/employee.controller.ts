import { Controller, Get } from '@nestjs/common';

@Controller('employee')
export class EmployeeController {
  @Get()
  getEmployee1(){
    return "employee data fetched successfully";
  }
}
