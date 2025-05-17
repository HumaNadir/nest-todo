import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule } from '@nestjs/config';
import { DataSource } from 'typeorm';


import { User } from './domain/entities/user/user.entity';
import { Todo } from './domain/entities/todo/todo.entity';


import { UserRepository } from './domain/entities/user/user.repository';


import { UserService } from './app/service/user.service';
import { AuthService } from './app/service/auth.service';
import { TodoService } from './app/service/todo.service';


import { GoogleStrategy } from './app/auth/strategies/google.strategy';
import { FacebookStrategy } from './app/auth/strategies/facebook.strategy';


import { UserController } from './web/controllers/user.controller';
import { AuthController } from './web/controllers/auth.controller';
import { TodoController } from './web/controllers/todo.controller';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'airforce',
      database: 'postgres',
      entities: [User, Todo],        
      synchronize: true,
    }),

    
    TypeOrmModule.forFeature([User, Todo]),

    PassportModule.register({ session: false }),
  ],

  controllers: [
    UserController,
    AuthController,
    TodoController,                  
  ],

  providers: [
    UserService,
    AuthService,
    TodoService,                     
    GoogleStrategy,
    FacebookStrategy,

    
    {
      provide: UserRepository,
      inject: [DataSource],
      useFactory: (dataSource: DataSource) =>
        dataSource.getRepository(User).extend(UserRepository.prototype),
    },
  ],
})
export class AppModule {}






