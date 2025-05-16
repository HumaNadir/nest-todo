

//interface

// export interface UserRepository{
//     create: ()=> Promise<void>;
//     fetchById: ()=> Promise<void>;
//     update: ()=> Promise<void>;
// }



//abstract class

export abstract class UserRepository {
    abstract fetchById():Promise<void>
}