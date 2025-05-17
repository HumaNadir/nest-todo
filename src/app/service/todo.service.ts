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

  async create(createDto: CreateTodoDto): Promise<Todo> {
    const todo = this.todoRepo.create(createDto);
    return await this.todoRepo.save(todo);
  }

  async findAll(): Promise<Todo[]> {
    return await this.todoRepo.find();
  }

  async findOne(id: number): Promise<Todo> {
    const todo = await this.todoRepo.findOne({ where: { id } });
    if (!todo) throw new NotFoundException('Todo not found');
    return todo;
  }

  async update(id: number, updateDto: UpdateTodoDto): Promise<Todo> {
    await this.todoRepo.update(id, updateDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.todoRepo.delete(id);
    if (result.affected === 0) throw new NotFoundException('Todo not found');
  }
}
