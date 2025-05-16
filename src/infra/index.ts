import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../domain/entities/user/user.entity';

export const DatabaseModule = TypeOrmModule.forRoot({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: +process.env.DB_PORT || 5432,
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASS || 'password',
  database: process.env.DB_NAME || 'todo_db',
  entities: [User],
  synchronize: true, 
  autoLoadEntities: true,
});
