"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseModule = void 0;
const typeorm_1 = require("@nestjs/typeorm");
const user_entity_1 = require("../domain/entities/user/user.entity");
exports.DatabaseModule = typeorm_1.TypeOrmModule.forRoot({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 5432,
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASS || 'huma463',
    database: process.env.DB_NAME || 'postgres',
    entities: [user_entity_1.User],
    synchronize: true,
    autoLoadEntities: true,
});
