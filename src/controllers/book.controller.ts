import { Request,Response } from "express";
import {Book} from '../types/book.type';
import { createBookDto } from "../dtos/book.dto";

// export const BookkSchema = z.object({
//     id: z.string().min(1,{message: "Is is required"}),
//     title: z.string().min(1, { message: "Title is required"}),
//     date: z.string().optional(),
// })

// export type Book = z.infer<typeof BookkSchema>;

// DTO - Data Tranfer Object 
// export const createBookDto = BookkSchema.pick({id:true,title:true});
// export type CreateBookDto = z.infer<typeof createBookDto>;
// Zod schema has many functions like pick, omit,partial,etc

// Commet after using zod 
// export type Book = {
//     id: String, 
//     title: string,
//     date?: string
// }


export const books: Book[] = [
    {id: "B-1",title: "1984"},
    {id: "B-2",title: "1985", date: "2022-10-10"},
]
export class BookController {

    createBook = (req:Request, res:Response)=>{
        const validation = createBookDto.safeParse(req.body);
        if(!validation.success){
            return res.status(400).json({errors: validation.error});
        }

        const{id,title} = validation.data;

        // const {id,title} = req.body; //destructure 
        // // const id = req.body.id; const title = req.body.title; 
        // if(!id){
        //     return res.status(400).json({message: 'Id is required'});
        // }
        // if(!title){
        //     return res.status(400).json({message: "Title is required"})
        // }

        const exist = books.find(book => book.id === id);

        if(exist){
            return res.status(400).json({message: `${id} already exist`})
        }
        const newBook: Book = {id,title};
        // {id: id, title: title} // same key and variable 
        books.push(newBook);
        return res.status(201).json(newBook);
    }

    getBooks = (req:Request,res:Response) => {
        // const books = [
        //     {id: "B-1",title: "1984"},
        //     {id: "B-2",title: "1985", date: "2022-10-10"},
        // ]
        const return_book : Book[] = books;
        return res.status(200).json(return_book)
    }
}