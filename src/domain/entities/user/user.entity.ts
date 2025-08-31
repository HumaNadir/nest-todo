import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Todo } from '../todo/todo.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
    id!: number;

  @Column({ unique: true })
    email!: string;

  @Column()
    password!: string;

  @Column({ default: new Date() })
    createdAt!: Date;


    @OneToMany(() => Todo, (todo) => todo.user)
  todos!: Todo[];

}



