import {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
} from "../controllers/book.controller.js";

export const routes = [
  {
    path: "getAllBooks",
    method: 'GET',
    version: 'v1',
    controller: getAllBooks,
  },
  {
    path: "getBookById/:id",
    method: 'GET',
    version: 'v1',
    controller: getBookById,
  },
  {
    path: "books/create",
    method: 'POST',
    version: 'v1',
    controller: createBook,
  },
  {
    path: "books/update/:id",
    method: 'POST',
    version: 'v1',
    controller: updateBook,
  },
  {
    path: "deleteBook/:id",
    method: 'GET',
    version: 'v1',
    controller: deleteBook,
  }
];
