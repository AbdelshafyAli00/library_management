import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Book } from './entities/book.entity';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { CategoriesService } from 'src/categories/categories.service';

@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(Book)
    private readonly bookRepository: Repository<Book>,

    private readonly categoriesService: CategoriesService,
  ) {}

  async create(createBookDto: CreateBookDto) {
    const existingBook = await this.findByIsbn(
      createBookDto.isbn,
    );

    if (existingBook) {
      throw new ConflictException(
        'Book already exists',
      );
    }

    const category =
      await this.categoriesService.findOne(
        createBookDto.categoryId,
      );

   const book = this.bookRepository.create({
    title: createBookDto.title,
    author: createBookDto.author,
    isbn: createBookDto.isbn,
    description: createBookDto.description,
    publishedYear: createBookDto.publishedYear,
    totalCopies: createBookDto.totalCopies,
    availableCopies: createBookDto.totalCopies,
    category,
});

    await this.bookRepository.save(book);

    return {
      message: 'Book created successfully',
      data: book,
    };
  }

  async findAll(page:number ,limit:number) {
    const skip = (page-1)*limit

    return this.bookRepository.find({
      relations: {
        category: true,
      },
      skip:skip ,
      take:limit ,
      order:{
        createdAt:'DESC'
      }
    });
  }

  async findOne(id: number) {
    const book = await this.bookRepository.findOne({
      where: { id },
      relations: {
        category: true,
      },
    });

    if (!book) {
      throw new NotFoundException(
        'Book not found',
      );
    }

    return book;
  }

  async update(
    id: number,
    updateBookDto: UpdateBookDto,
  ) {
    const book = await this.findOne(id);

    if (
      updateBookDto.isbn &&
      updateBookDto.isbn !== book.isbn
    ) {
      const existingBook =
        await this.findByIsbn(updateBookDto.isbn);

      if (existingBook) {
        throw new ConflictException(
          'Book already exists',
        );
      }
    }

    if (updateBookDto.categoryId) {
      book.category =
        await this.categoriesService.findOne(
          updateBookDto.categoryId,
        );
    }

    Object.assign(book, updateBookDto);

    await this.bookRepository.save(book);

    return {
      message: 'Book updated successfully',
      data: book,
    };
  }

  async remove(id: number) {
    const book = await this.findOne(id);

    await this.bookRepository.remove(book);

    return {
      message: 'Book deleted successfully',
    };
  }

  async findByIsbn(isbn: string) {
    return this.bookRepository.findOne({
      where: { isbn },
    });
  }

  async save(book: Book) {
  return this.bookRepository.save(book);
}
}