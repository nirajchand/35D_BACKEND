import {z} from 'zod';
import { BookkSchema } from '../types/book.type';

export const createBookDto = BookkSchema.pick({id:true,title:true});
export type CreateBookDto = z.infer<typeof createBookDto>;