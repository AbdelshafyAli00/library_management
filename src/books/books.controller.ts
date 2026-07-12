import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

import { UserRole } from 'src/users/entities/user.entity';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { PaginationQueryDto } from './dto/pagination-query.dto';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Books')
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

    @Post()
    @Roles(UserRole.ADMIN)
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @ApiBearerAuth()
    @ApiOperation({summary: 'create a new book '})
    @ApiResponse({status:201,description:"Book created successfully"})
    @ApiResponse({status:401,description:"Unauthorized"})
    @ApiResponse({status:409,description:"Book already exists"})
  create(@Body() createBookDto: CreateBookDto) {
    return this.booksService.create(createBookDto);
  }



  @Get()
  @ApiOperation({summary:"Get all books"})
  @ApiQuery({ name:'page' , required:false , example:1})
  @ApiQuery({ name:'limit' , required:false , example:10})
  @ApiResponse({status:200,description:"Books retrieved successfully"})
  findAll(@Query() query: PaginationQueryDto) {
    return this.booksService.findAll(query.page, query.limit);
  }




  @Get(':id')
  @ApiOperation({summary:"Get book by id"})
  @ApiResponse({status:200,description:"Books retrieved successfully"})
  @ApiResponse({status:404,description:'Book not found'})

  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.findOne(id);
  }


  @Patch(':id')
  @Roles(UserRole.ADMIN)
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @ApiBearerAuth()
  @ApiOperation({summary:"Update a book"})
  @ApiResponse({status:200,description:"Book updated successfully"})
  @ApiResponse({status:404,description:"Book not found"})
  @ApiResponse({status:409,description:"Book already exists"})
  @ApiResponse({status: 401, description: 'Unauthorized'})
  @ApiResponse({status: 403, description: 'Forbidden'})
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBookDto: UpdateBookDto,
  ) {
    return this.booksService.update(id, updateBookDto);
  }


  @Delete(':id')
  @Roles(UserRole.ADMIN)
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @ApiBearerAuth()
  @ApiOperation({summary:"Delete a book "})
  @ApiResponse({status:200 , description:"Book deleted successfully"})
  @ApiResponse({status:404,description:"Book not found"})
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.remove(id);
  }
}
