import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
} from 'typeorm';
import { Category } from 'src/categories/entities/category.entity';

@Entity()
export class Book {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  author: string;

  @Column({
    unique: true,
  })
  isbn: string;

  @Column({
    nullable: true,
  })
  description: string;

  @Column()
  publishedYear: number;
  @Column()
  totalCopies: number;

  @Column()
  availableCopies: number;

  @ManyToOne(
    () => Category,
    (category) => category.books,
    {
      onDelete: 'CASCADE',
    },
  )
  @JoinColumn({
    name: 'categoryId',
  })
  category: Category;

  @CreateDateColumn()
   createdAt:Date

@UpdateDateColumn()
 updatedAt:Date
}