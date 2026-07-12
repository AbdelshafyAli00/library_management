import { ApiProperty } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateBookDto {
  @ApiProperty({example:"Nodejs"})
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({example:"Robert C"})
  @IsString()
  @IsNotEmpty()
  author: string;

  @ApiProperty({example:"9780132350884"})
  @IsString()
  @IsNotEmpty()
  isbn: string;

  @ApiProperty({example:" The book to learn a backend with nodejs "})
  @IsString()
  @IsOptional()
  description: string;

  @ApiProperty({example:2008})
  @IsInt()
  publishedYear: number;


  @ApiProperty({example:10})
  @IsInt()
  @Min(1)
  totalCopies: number;


  @ApiProperty({example:1})
  @IsInt()
  categoryId: number;
}