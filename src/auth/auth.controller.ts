import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Authentication')
@Controller('/api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {

  }

  @Post('register')
  @ApiOperation({
   summary: 'Register a new user',
})
@ApiResponse({
  status: 201,
  description: 'User registered successfully',
})

  async Register(@Body() registerDto:RegisterDto){
    return this.authService.register(registerDto)
  }

  @Post('login')
  @ApiOperation({
  summary: 'Login user',
})
@ApiResponse({
  status: 200,
  description: 'Login successful',
})

 @ApiResponse({
  status: 401,
  description: 'Invalid email or password',
})

  async Login(@Body() loginDto:LoginDto){
    return this.authService.login(loginDto)

  }
}
