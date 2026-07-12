import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class AuthService {
    constructor(
        private readonly userService:UsersService ,
        private jwtService:JwtService
    ){}

    async register(registerDto:RegisterDto){
        const existingUser = await this.userService.findByEmail(registerDto.email)
        if(existingUser){
            throw new ConflictException('Email already exists')
        }

        const hashPassword = await bcrypt.hash(registerDto.password,12)
        const user = await this.userService.create({...registerDto,password:hashPassword})

        return {message: 'User created successfully', user:{
            id:user.id ,
            name:user.name,
            email:user.email ,
            role:user.role

        }}

    }

    async login(loginDto:LoginDto){
        const user = await this.userService.findByEmail(loginDto.email)
       if (!user) {
        throw new UnauthorizedException('Invalid email or password');
  }


        const isMatchPassword = await bcrypt.compare(loginDto.password,user.password)
         if(!isMatchPassword){
             throw new UnauthorizedException('Invalid email or password')       
            }

     const payload = {
        sub:user.id ,
        email:user.email,
        role:user.role
     }

     const token = await this.jwtService.signAsync(payload)
             
     return { message: 'Login successful', token  }
    }
}