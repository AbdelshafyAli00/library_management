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

@Controller('borrowings')
export class BorrowingsController {
  constructor(
    private readonly borrowingsService: BorrowingsService,
  ) {}

  @Post()
 @UseGuards(AuthGuard('jwt'))
  borrow(
    @Req() req,
    @Body() createBorrowingDto: CreateBorrowingDto,
  ) {
    return this.borrowingsService.borrow(
      req.user.id,
      createBorrowingDto,
    );
  }

  @Patch(':id/return')
 @UseGuards(AuthGuard('jwt'))
  returnBook(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.borrowingsService.returnBook(id);
  }

  @Get('me')
  @UseGuards(AuthGuard('jwt'))
  myBorrowings(@Req() req) {
    return this.borrowingsService.myBorrowings(
      req.user.id,
    );
  }

  @Get()
  @UseGuards(AuthGuard('jwt'))
  findAll() {
    return this.borrowingsService.findAll();
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.borrowingsService.findOne(id);
  }

  @Delete(':id')
 @UseGuards(AuthGuard('jwt'))
  remove(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.borrowingsService.remove(id);
  }
}