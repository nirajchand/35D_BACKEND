import {Book} from '../types/book.type';

export const books: Book[] = [
    {id: "B-1",title: "1984"},
    {id: "B-2",title: "1985", date: "2022-10-10"},
]

export interface IBookRepository{
    getAllBooks(): Book[];
    createBook(book: Book): Book;
    getBooksById?(id: string):Book | undefined;
}

export class BookRepository implements IBookRepository{
    createBook(book: Book): Book {
        books.push(book);
        return book;
    }
    getAllBooks(): Book[] {
        return books;
    }

    getBooksById(id: string): Book | undefined {
        return books.find(book => book.id === id);
    }
}

