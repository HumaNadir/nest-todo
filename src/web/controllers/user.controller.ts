import { Controller, Post, Body } from '@nestjs/common';
import { CreateUserDto, LoginUserDto } from '../../app/dtos/user.dto';
import { UserService } from '../../app/service/user.service';
import { AuthService } from '../../app/service/auth.service';
import { UnauthorizedException } from '@nestjs/common';


@Controller('users')
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly authService: AuthService,
  ) {}

  @Post('signup')
  async signup(@Body() dto: CreateUserDto) {
    return this.userService.signup(dto);
  }
  

  @Post('login')
async login(@Body() dto: LoginUserDto) {
  const user = await this.authService.validateUser(dto.email, dto.password);
  if (!user) {
    throw new UnauthorizedException('Invalid credentials');
  }
  return this.authService.login(user);
}
}