"use strict";
//interface
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
// export interface UserRepository{
//     create: ()=> Promise<void>;
//     fetchById: ()=> Promise<void>;
//     update: ()=> Promise<void>;
// }
//abstract class
/* export abstract class UserRepository {
    abstract fetchById():Promise<void>
} */
const typeorm_1 = require("typeorm");
class UserRepository extends typeorm_1.Repository {
    findByEmail(email) {
        return this.findOne({ where: { email } });
    }
}
exports.UserRepository = UserRepository;
