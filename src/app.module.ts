// src/app.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

import { User } from './domain/entities/user/user.entity';
import { UserRepository } from './domain/entities/user/user.repository';
TypeOrmModule.forFeature([User]);
import { UserService } from './app/service/user.service';
import { UserController } from './web/controllers/user.controller';

@Module({
  imports: [
    
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',      
      port: 5432,             
      username: 'postgres',   
      password: 'airforce', 
      database: 'postgres', 
      entities: [User],       
      synchronize: true,      
    }),

   
    TypeOrmModule.forFeature([User]),
  ],

  providers: [
    UserService,

    
    {
      provide: UserRepository,
      inject: [DataSource],
      useFactory: (dataSource: DataSource) => {
        return dataSource.getRepository(User).extend(UserRepository.prototype);
      },
    },
  ],

  controllers: [UserController],
})
export class AppModule {}





