import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  CreateDateColumn,
  Column,
} from 'typeorm';

import { User } from 'src/users/entities/user.entity';
import { Book } from 'src/books/entities/book.entity';

@Entity()
export class Borrowing {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(
    () => User,
    {
      eager: true,
      onDelete: 'CASCADE',
    },
  )
  user: User;

  @ManyToOne(
    () => Book,
    {
      eager: true,
      onDelete: 'CASCADE',
    },
  )
  book: Book;

  @CreateDateColumn()
  borrowDate: Date;

  @Column({
    type: 'timestamp',
    nullable: true,
  })
  returnDate: Date | null;
}