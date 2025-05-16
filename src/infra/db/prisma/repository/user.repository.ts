import { UserRepository } from "../../../../domain/entities/user/user.repository";



export class UserRepositoryImpl extends UserRepository{
   async  fetchById(): Promise<void> {
        // await this.repo.findOne({where:{id: id}})\
        return console.log("asdasd")
    }
}