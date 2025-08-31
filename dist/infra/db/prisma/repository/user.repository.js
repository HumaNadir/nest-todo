"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepositoryImpl = void 0;
const user_repository_1 = require("../../../../domain/entities/user/user.repository");
class UserRepositoryImpl extends user_repository_1.UserRepository {
    async fetchById() {
        // await this.repo.findOne({where:{id: id}})\
        return console.log("asdasd");
    }
}
exports.UserRepositoryImpl = UserRepositoryImpl;
