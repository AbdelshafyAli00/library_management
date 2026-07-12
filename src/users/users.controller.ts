import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { AuthGuard } from '@nestjs/passport';
import { UserRole } from './entities/user.entity';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}


@Post()
@Roles(UserRole.ADMIN)
@UseGuards(AuthGuard('jwt'), RolesGuard)
@ApiBearerAuth()
@ApiOperation({summary: 'Create a new user'})
@ApiResponse({status: 201,description: 'User created successfully'})
@ApiResponse({status: 401,description: 'Unauthorized'})
@ApiResponse({status: 403,description: 'Forbidden'})
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

@Get()
@Roles(UserRole.ADMIN)
@UseGuards(AuthGuard('jwt'), RolesGuard)
@ApiBearerAuth()
@ApiOperation({summary: 'Get all users'})
@ApiResponse({status: 200,description: 'Users retrieved successfully'})
@ApiResponse({ status: 401,description: 'Unauthorized'})
@ApiResponse({status: 403,description: 'Forbidden'})

  findAll() {
    return this.usersService.findAll();
  }

  
@Patch(':id')
@Roles(UserRole.ADMIN)
@UseGuards(AuthGuard('jwt'), RolesGuard)
@ApiBearerAuth()
@ApiOperation({summary: 'Update user'})
@ApiResponse({status: 200,description: 'User updated successfully'})
@ApiResponse({status: 401,description: 'Unauthorized'})
@ApiResponse({status: 403,description: 'Forbidden'})
@ApiResponse({status: 404,description: 'User not found'})
  update(@Param('id', ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  
@Delete(':id')
@Roles(UserRole.ADMIN)
@UseGuards(AuthGuard('jwt'), RolesGuard)
@ApiBearerAuth()
@ApiOperation({summary: 'Delete user'})
@ApiResponse({status: 200,description: 'User deleted successfully'})
@ApiResponse({status: 401,description: 'Unauthorized'})
@ApiResponse({status: 403,description: 'Forbidden'})

  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}
