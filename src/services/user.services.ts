import { CreatedUserDto, UserResponseDto } from "../dtos/user.dto";
import { USerRepositoryInterface } from "../interfaces/user.respository.interface";
export class UserService  {
    // Dependency Injection 
    constructor(private userRepository: USerRepositoryInterface){}

    async registerUser(userData: CreatedUserDto): Promise<UserResponseDto>{
        // Business logic 
        const newUser = await this.userRepository.createUser(userData);
        // Validation after query if needed 
        // ... if duplicate found, throw error 
        // map and transform 

        const respose: UserResponseDto = {
            id : newUser._id,
            name: newUser.name,
            email: newUser.email??"N?A",
            createAt: newUser.createdAt
        };
        return respose;
    }
}