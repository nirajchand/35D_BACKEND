import { IBookRepository, BookRepository } from "../repositories/book.repository";
import { Book } from "../types/book.type";
import { CreateBookDto } from "../dtos/book.dto";

let bookRepository: IBookRepository = new BookRepository();

export class BookService {

    getAllBooks(): Book[] {
        const response: Book[] = bookRepository
            .getAllBooks()
            .map((book: Book) => {
                return {
                    ...book,
                    title: book.title.toUpperCase(),
                };
            });
        return response;
    }

    createBook(bookDTO: CreateBookDto): Book {
        const newBook: Book = {
            id: bookDTO.id,
            title: bookDTO.title
        };

        const existingBook = bookRepository.getBooksById?.(newBook.id);

        if (existingBook) {
            throw new Error(`${newBook.id} already exists`);
        }

        return bookRepository.createBook(newBook);
    }

    getBookByID()

}
