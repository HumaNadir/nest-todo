import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Todo } from '../../domain/entities/todo/todo.entity';
import { CreateTodoDto, UpdateTodoDto } from '../dtos/todo.dto';

@Injectable()
export class TodoService {
  constructor(
    @InjectRepository(Todo)
    private readonly todoRepo: Repository<Todo>,
  ) {}

  async create(userId: number, createDto: CreateTodoDto): Promise<Todo> {
    const todo = this.todoRepo.create({
      ...createDto,
      user: { id: userId } as any, // link todo to user
    });
    return await this.todoRepo.save(todo);
  }

  async findAll(userId: number): Promise<Todo[]> {
    return await this.todoRepo.find({
      where: { user: { id: userId } },
      relations: ['user'], // include user data if needed
    });
  }

  async findOne(userId: number, id: number): Promise<Todo> {
    const todo = await this.todoRepo.findOne({
      where: { id, user: { id: userId } },
    });
    if (!todo) throw new NotFoundException('Todo not found');
    return todo;
  }

  async update(userId: number, id: number, dto: UpdateTodoDto): Promise<Todo> {
    const todo = await this.todoRepo.findOne({
      where: { id, user: { id: userId } },
    });
    if (!todo) throw new NotFoundException('Todo not found');
    Object.assign(todo, dto);
    return await this.todoRepo.save(todo);
  }

  async remove(userId: number, id: number): Promise<void> {
    const todo = await this.findOne(userId, id);
    await this.todoRepo.remove(todo);
  }
}
