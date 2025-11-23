import {z} from 'zod';
import { UserSchema } from '../types/user.type';

// What clients sends when creating a new user 
export const CreatedUserDto = UserSchema.extend({
    password: z.string().min(6),
});

export type CreatedUserDto = z.infer<typeof CreatedUserDto>;

// what server responds with when sending user data 

export const UserResponseDto = z.object({
    id: z.string(),
    name: z.string(),
    email: z.email(),
    createAt: z.date()
})

export type UserResponseDto = z.infer<typeof UserResponseDto>;