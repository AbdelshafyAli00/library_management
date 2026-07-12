import { ApiProperty } from '@nestjs/swagger';
import {
 IsEmail,
 IsNotEmpty,
 IsString,
 MinLength
} from 'class-validator';

export class CreateUserDto {
    @ApiProperty({example: 'Ahmed '})
    @IsString()
    @IsNotEmpty()
    name:string 

    @ApiProperty({example: 'ahmed@gmail.com'})
    @IsEmail()
    email:string 
    

    @ApiProperty({example: 'Ahmed@1234'})
    @IsString()
    @MinLength(8)
    password:string 

  

}
