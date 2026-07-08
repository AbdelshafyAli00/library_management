import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async create(createCategoryDto: CreateCategoryDto) {
    const existingCategory = await this.findByName(
      createCategoryDto.name,
    );

    if (existingCategory) {
      throw new ConflictException(
        'Category already exists',
      );
    }

    const category = this.categoryRepository.create(
      createCategoryDto,
    );

    await this.categoryRepository.save(category);

    return {
      message: 'Category created successfully',
      data: category,
    };
  }

  async findAll() {
    return await this.categoryRepository.find();
  }

  async findOne(id: number) {
    const category = await this.categoryRepository.findOne({
      where: { id },
    });

    if (!category) {
      throw new NotFoundException(
        'Category not found',
      );
    }

    return category;
  }

  async update(
    id: number,
    updateCategoryDto: UpdateCategoryDto,
  ) {
    const category = await this.findOne(id);

    if (
      updateCategoryDto.name &&
      updateCategoryDto.name !== category.name
    ) {
      const existingCategory = await this.findByName(
        updateCategoryDto.name,
      );

      if (existingCategory) {
        throw new ConflictException(
          'Category already exists',
        );
      }
    }

    Object.assign(category, updateCategoryDto);

    await this.categoryRepository.save(category);

    return {
      message: 'Category updated successfully',
      data: category,
    };
  }

  async remove(id: number) {
    const category = await this.findOne(id);

    await this.categoryRepository.remove(category);

    return {
      message: 'Category deleted successfully',
    };
  }

  async findByName(name: string) {
    return await this.categoryRepository.findOne({
      where: { name },
    });
  }
}