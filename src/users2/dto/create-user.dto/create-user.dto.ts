import { IsEmail, IsInt, IsString, Min, MinLength } from "class-validator";

export class CreateUserDto {
  @IsString()
  @MinLength(3)
  name:string;
  @Min(1)
  @IsInt()
  age:number;
  @IsEmail()
  email:string;
  @Min(10)
  @IsInt()
  mobile:number;
}
