import { UserDocument,User } from "../types/user.type";

export interface USerRepositoryInterface{
    createUser(user: User): Promise<UserDocument>;
    getUsers():Promise<UserDocument[]>;
}