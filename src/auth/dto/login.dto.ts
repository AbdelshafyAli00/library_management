import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, MinLength } from "class-validator";


export class LoginDto{
    @ApiProperty({
        example:"abdelshafy0000@gmail.com"
    })
    @IsEmail()
    email:string

     @ApiProperty({
        example:"abdelshafy0000" ,
        minLength:8
     })
    @IsString()
    @MinLength(8)
    password:string
}