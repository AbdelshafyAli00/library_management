import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { UserRole } from 'src/users/entities/user.entity';

import { Roles } from 'src/auth/decorators/roles.decorator';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';


@ApiTags('Categories')
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

@Post()
@Roles(UserRole.ADMIN)
@UseGuards(AuthGuard('jwt'), RolesGuard)
@ApiBearerAuth()
@ApiOperation({summary: 'Create a new category'})
@ApiResponse({ status: 201, description: 'Category created successfully'})
@ApiResponse({status: 401, description: 'Unauthorized'})
@ApiResponse({status: 403, description: 'Forbidden'})
@ApiResponse({status: 409, description: 'Category already exists'})
  create(@Body() createCategoryDto: CreateCategoryDto) {
    return this.categoriesService.create(createCategoryDto);
  }



  @Get()
  @ApiOperation({summary: 'Get all categories'})
  @ApiResponse({status: 200, description: 'Categories retrieved successfully'})
  findAll() {
    return this.categoriesService.findAll();
  }


  @Get(':id')
  @ApiOperation({summary: 'Get category by id'})
  @ApiResponse({status: 200,description: 'Category retrieved successfully'})
 @ApiResponse({status: 404, description: 'Category not found'})
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.categoriesService.findOne(id);
  }


  
@Patch(':id')
@Roles(UserRole.ADMIN)
@UseGuards(AuthGuard('jwt'), RolesGuard)
@ApiBearerAuth()
@ApiOperation({summary: 'Update a category'})
@ApiResponse({status: 200,description: 'Category updated successfully'})
@ApiResponse({status: 401,description: 'Unauthorized'})
@ApiResponse({status:403,description:'Forbidden'})
@ApiResponse({ status: 404,description: 'Category not found'})
@ApiResponse({status: 409,description: 'Category already exists'})
    update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCategoryDto: UpdateCategoryDto,
  ) {
    return this.categoriesService.update(id, updateCategoryDto);
  }



@Delete(':id')
@Roles(UserRole.ADMIN)
@UseGuards(AuthGuard('jwt'), RolesGuard)
@ApiBearerAuth()
@ApiOperation({summary: 'Delete a category'})
@ApiResponse({status: 200, description: 'Category deleted successfully'})
@ApiResponse({status: 401, description: 'Unauthorized'})
@ApiResponse({status:403,description:'Forbidden'})
@ApiResponse({status: 404,description: 'Category not found'})
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.categoriesService.remove(id);
  }
}
