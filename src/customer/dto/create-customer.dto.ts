import { IsInt, IsString, Min, MinLength } from "class-validator";

export class CreateCustomerDto{
@IsString()
@MinLength(5)
name:string;
@IsInt()
@Min(2)
age:number;
};