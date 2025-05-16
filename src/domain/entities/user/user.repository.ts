

//interface

// export interface UserRepository{
//     create: ()=> Promise<void>;
//     fetchById: ()=> Promise<void>;
//     update: ()=> Promise<void>;
// }



//abstract class

/* export abstract class UserRepository {
    abstract fetchById():Promise<void>
} */

import { Repository } from 'typeorm';
import { User } from './user.entity';

export class UserRepository extends Repository<User> {
  findByEmail(email: string) {
    return this.findOne({ where: { email } });
  }
}

