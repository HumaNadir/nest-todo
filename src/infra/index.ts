import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../domain/entities/user/user.entity';

export const DatabaseModule = TypeOrmModule.forRoot({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASS || 'huma463',
  database: process.env.DB_NAME || 'postgres',
  entities: [User],
  synchronize: true, 
  autoLoadEntities: true,
});
