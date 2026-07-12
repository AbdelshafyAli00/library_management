import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository:Repository<User>
  ){

  }
  async create(createUserDto: CreateUserDto) {
     const user = this.userRepository.create(createUserDto);
      return  this.userRepository.save(user);

  }

  findAll() {
    return this.userRepository.find();
  }
   async findOne(id: number) {
  const user = await this.userRepository.findOne({
    where: { id },
  });

  if (!user) {
    throw new NotFoundException('User not found');
  }

  return user;
}
  async findByEmail(email: string) {
    return  await this.userRepository.findOne({where:{email}})
     
  }

 async update(id: number, updateUserDto: UpdateUserDto) {
  const user = await this.findOne(id);

  Object.assign(user, updateUserDto);

  await this.userRepository.save(user);

  return { message: 'User updated successfully',data: user}
}

  async remove(id: number) {
  const user = await this.findOne(id);

  await this.userRepository.remove(user);

  return {message: 'User deleted successfully'};
}
}
