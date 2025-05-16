import { Controller, Post, Body } from '@nestjs/common';
import { CreateUserDto } from '../../app/dtos/user.dto';
import { UserService } from '../../app/service/user.service';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('signup')
  async signup(@Body() dto: CreateUserDto) {
    return this.userService.signup(dto);
  }
}

