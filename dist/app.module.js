"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const passport_1 = require("@nestjs/passport");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const typeorm_2 = require("typeorm");
const local_strategy_1 = require("./app/auth/strategies/local.strategy");
const user_entity_1 = require("./domain/entities/user/user.entity");
const todo_entity_1 = require("./domain/entities/todo/todo.entity");
const user_repository_1 = require("./domain/entities/user/user.repository");
const user_service_1 = require("./app/service/user.service");
const auth_service_1 = require("./app/service/auth.service");
const todo_service_1 = require("./app/service/todo.service");
const google_strategy_1 = require("./app/auth/strategies/google.strategy");
const facebook_strategy_1 = require("./app/auth/strategies/facebook.strategy");
const jwt_strategy_1 = require("./app/auth/strategies/jwt.strategy");
const user_controller_1 = require("./web/controllers/user.controller");
const auth_controller_1 = require("./web/controllers/auth.controller");
const todo_controller_1 = require("./web/controllers/todo.controller");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            typeorm_1.TypeOrmModule.forRoot({
                type: 'postgres',
                host: 'localhost',
                port: 5432,
                username: 'postgres',
                password: 'huma463',
                database: 'postgres',
                entities: [user_entity_1.User, todo_entity_1.Todo],
                synchronize: true,
            }),
            typeorm_1.TypeOrmModule.forFeature([user_entity_1.User, todo_entity_1.Todo]),
            passport_1.PassportModule.register({ session: false }),
            jwt_1.JwtModule.registerAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: async (config) => ({
                    secret: config.get('JWT_SECRET') || 'supersecretkey',
                    signOptions: { expiresIn: '1h' },
                }),
            }),
        ],
        controllers: [user_controller_1.UserController, auth_controller_1.AuthController, todo_controller_1.TodoController],
        providers: [
            user_service_1.UserService,
            auth_service_1.AuthService,
            todo_service_1.TodoService,
            google_strategy_1.GoogleStrategy,
            facebook_strategy_1.FacebookStrategy,
            jwt_strategy_1.JwtStrategy,
            local_strategy_1.LocalStrategy,
            {
                provide: user_repository_1.UserRepository,
                inject: [typeorm_2.DataSource],
                useFactory: (dataSource) => dataSource.getRepository(user_entity_1.User).extend(user_repository_1.UserRepository.prototype),
            },
        ],
        // ✅ Optional: Export Passport/JWT if you plan to use them outside AppModule
        exports: [passport_1.PassportModule, jwt_1.JwtModule],
    })
], AppModule);
