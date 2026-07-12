import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource,IsNull, Repository } from 'typeorm';


import { Borrowing } from './entities/borrowing.entity';
import { CreateBorrowingDto } from './dto/create-borrowing.dto';

import { BooksService } from 'src/books/books.service';
import { UsersService } from 'src/users/users.service';
import { UserRole } from 'src/users/entities/user.entity';

@Injectable()
export class BorrowingsService {
  constructor(
    @InjectRepository(Borrowing)
    private readonly borrowingRepository: Repository<Borrowing>,

    private readonly booksService: BooksService,

    private readonly usersService: UsersService,

    private readonly dataSource :DataSource 
  ) {}


  async borrow(userId: number, createBorrowingDto: CreateBorrowingDto) {
    const user = await this.usersService.findOne(userId);

    const book = await this.booksService.findOne(createBorrowingDto.bookId);

    if (book.availableCopies <= 0) {
      throw new BadRequestException('No available copies available');
    }

    const existingBorrow = await this.borrowingRepository.findOne({
      where: {
        user: {
          id: userId,
        },
        book: {
          id: book.id,
        },
        returnDate: IsNull(),
      },
    });

    if (existingBorrow) {
      throw new BadRequestException('You already borrowed this book');
    }

    const borrowing = this.borrowingRepository.create({
      user,
      book,
    });


    await this.dataSource.transaction(async(manager)=>{
       await manager.save(borrowing);
       
      book.availableCopies-=1;

      await manager.save(book);
    })
    


    return {
      message: 'Book borrowed successfully',
      data: borrowing,
    };
  }



  async returnBook(id: number, userId: number, role: UserRole) {
    const borrowing = await this.borrowingRepository.findOne({
      where: {
        id,
      },
    });

    if (!borrowing) {
      throw new NotFoundException('Borrowing not found');
    }

    if (borrowing.user.id !== userId && role !== UserRole.ADMIN) {
      throw new ForbiddenException('Access denied');
    }

    if (borrowing.returnDate) {
      throw new BadRequestException('Book already returned');
    }

   await this.dataSource.transaction(async (manager) => {
      borrowing.returnDate = new Date();

      await manager.save(borrowing);

       borrowing.book.availableCopies += 1;

      await manager.save(borrowing.book);
     })

     return { message: 'Book returned successfully'}
 }


  async myBorrowings(userId: number) {
    return await this.borrowingRepository.find({
      where: {
        user: {
          id: userId,
        },
      },
    });
  }

  async findAll() {
    return await this.borrowingRepository.find();
  }

  async findOne(id: number) {
    const borrowing = await this.borrowingRepository.findOne({
      where: {
        id,
      },
    });

    if (!borrowing) {
      throw new NotFoundException('Borrowing not found');
    }

    return borrowing;
  }

  async remove(id: number) {
    const borrowing = await this.findOne(id);

    await this.borrowingRepository.remove(borrowing);

    return {
      message: 'Borrowing deleted successfully',
    };
  }
}
