import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";


export class RegisterDto {
    @ApiProperty({
        example:"Abdelshafy"
    })
    @IsString()
    @IsNotEmpty()
    name:string
 
    
    @ApiProperty({
        example:"abdelshafy00@gmail.com"
    })
    @IsEmail()
    email:string
    
    @ApiProperty({
        example:'abdelshafy0000' ,
        minLength:8,
    })
    @IsString()
    @MinLength(8)
    password:string
}