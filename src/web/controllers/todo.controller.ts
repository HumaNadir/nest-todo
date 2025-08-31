import { Controller, Post, Body, Get, Param, Patch, Delete, Put, UseGuards } from '@nestjs/common';
import { TodoService } from '../../app/service/todo.service';
import { CreateTodoDto, UpdateTodoDto } from '../../app/dtos/todo.dto';
import { JwtAuthGuard } from '../../app/auth/jwt-auth.guard';
import { UserId } from '../../app/auth/user.decorator';



@Controller('todos')
@UseGuards(JwtAuthGuard)
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Post()
  create(@UserId() userId: number, @Body() dto: CreateTodoDto) {
    return this.todoService.create(userId, dto);
  }

  @Get()
  findAll(@UserId() userId: number) {
    return this.todoService.findAll(userId);
  }

  @Get(':id')
  findOne(@UserId() userId: number, @Param('id') id: number) {
    return this.todoService.findOne(userId, id);
  }

  @Put(':id')
  update(@UserId() userId: number, @Param('id') id: number, @Body() dto: UpdateTodoDto) {
    return this.todoService.update(userId, id, dto);
  }

  @Delete(':id')
  remove(@UserId() userId: number, @Param('id') id: number) {
    return this.todoService.remove(userId, id);
  }
}
