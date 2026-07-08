import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { BorrowingsController } from './borrowings.controller';
import { BorrowingsService } from './borrowings.service';

import { Borrowing } from './entities/borrowing.entity';
import { BooksModule } from 'src/books/books.module';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Borrowing]),
    BooksModule,
    UsersModule,
  ],
  controllers: [BorrowingsController],
  providers: [BorrowingsService],
})
export class BorrowingsModule {}