import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { BorrowingsService } from './borrowings.service';
import { CreateBorrowingDto } from './dto/create-borrowing.dto';
import { AuthGuard } from '@nestjs/passport';

import { UserRole } from 'src/users/entities/user.entity';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Borrowings')
@Controller('borrowings')
export class BorrowingsController {
  constructor(
    private readonly borrowingsService: BorrowingsService,
  ) {}

@Post()
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
@ApiOperation({ summary: 'Borrow a book' })
@ApiResponse({status: 201, description: 'Book borrowed successfully'})
@ApiResponse({status: 400,description: 'No available copies or you already borrowed this book'})
@ApiResponse({status: 401,description: 'Unauthorized'})
@ApiResponse({status: 404,description: 'Book or user not found'})

  borrow( @Req() req, @Body() createBorrowingDto: CreateBorrowingDto) {
   
    return this.borrowingsService.borrow(
      req.user.id,
      createBorrowingDto,
    );
  }

@Patch(':id/return')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
@ApiOperation({summary: 'Return a borrowed book'})
@ApiResponse({status: 200, description: 'Book returned successfully'}) 
@ApiResponse({status: 400,description: 'Book already returned'})
@ApiResponse({status: 401,description: 'Unauthorized'})
@ApiResponse({status: 403,description: 'Access denied'})
@ApiResponse({status: 404,description: 'Borrowing not found'})
  returnBook(@Req() req,@Param('id', ParseIntPipe) id: number) {
  return this.borrowingsService.returnBook(
    id,
    req.user.id,
    req.user.role,
  );
}

@Get('me')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
@ApiOperation({summary: 'Get my borrowings'})
@ApiResponse({status: 200,description: 'Borrowings retrieved successfully'})
@ApiResponse({status: 401,description: 'Unauthorized'})
  myBorrowings(@Req() req) {
    return this.borrowingsService.myBorrowings(
      req.user.id,
    );
  }

  @Get()
@Roles(UserRole.ADMIN)
@UseGuards(AuthGuard('jwt'), RolesGuard)
@ApiBearerAuth()
@ApiOperation({summary: 'Get all borrowings'})
@ApiResponse({status: 200,description: 'Borrowings retrieved successfully'})
@ApiResponse({status: 401,description: 'Unauthorized'})
@ApiResponse({status: 403,description: 'Forbidden'})

  findAll() {
    return this.borrowingsService.findAll();
  }


@Get(':id')
@Roles(UserRole.ADMIN)
@UseGuards(AuthGuard('jwt'), RolesGuard)
@ApiBearerAuth()
@ApiOperation({summary: 'Get borrowing by id'})
@ApiResponse({status: 200, description: 'Borrowing retrieved successfully'})
@ApiResponse({status: 401, description: 'Unauthorized'})
@ApiResponse({status: 403, description: 'Forbidden'})
@ApiResponse({status: 404,description: 'Borrowing not found'})
 
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.borrowingsService.findOne(id);
  }


@Delete(':id')
@Roles(UserRole.ADMIN)
@UseGuards(AuthGuard('jwt'), RolesGuard)
@ApiBearerAuth()
@ApiOperation({summary: 'Delete a borrowing'})
@ApiResponse({status: 200,description: 'Borrowing deleted successfully'})
@ApiResponse({status: 401, description: 'Unauthorized'})
@ApiResponse({status: 403,description: 'Forbidden'})
@ApiResponse({status: 404, description: 'Borrowing not found'})
remove(@Param('id', ParseIntPipe) id: number) {
    return this.borrowingsService.remove(id);
  }
}