import { data } from "../models/books.js";

import { readJson, errorHandler, getIdFromUrl } from "../utils/index.utils.js";
import { HttpError } from "../errors/http.error.js";
import { createBookSchema, updateBookSchema } from "../schemas/book.schema.js";

export const getAllBooks = async (req, res) => {
  try {
    res.writeHead(200, {
      "Content-Type": "application/json"
    });
    res.write(JSON.stringify(data));
    res.end();
  } catch (e) {
    errorHandler(res, e);
  }
};

export const getBookById = async (req, res) => {
  try {
    const id = getIdFromUrl(req.url);
    const book = data.find(book => book.id === id);

    res.writeHead(200, {
      "Content-Type": "application/json"
    });
    res.write(JSON.stringify(book ?? { error: 'Book not found' }));
    res.end();
  } catch (e) {
    errorHandler(res, e);
  }
};

export const createBook = async (req, res) => {
  try {
    const body = await readJson(req);
    const { error, value } = createBookSchema.validate(body);

    if (error) throw new HttpError(error.message, 500);

    const id = data.length === 0 ? 1 : Math.max(...data.map(book => book.id)) + 1;
    const book = { id, ...value };

    data.push(book);

    res.writeHead(200, {
      "Content-Type": "application/json"
    });
    res.write(JSON.stringify(book));
    res.end();
  } catch (e) {
    errorHandler(res, e);
  }
};

export const updateBook = async (req, res) => {
  try {
    const id = getIdFromUrl(req.url);
    const index = data.findIndex(book => book.id === id);

    if (index === -1) throw new HttpError('Book not found', 500);

    const body = await readJson(req);
    const { error, value } = updateBookSchema.validate(body);

    if (error) throw new HttpError(error.message, 500);

    data[index] = { ...data[index], ...value };

    res.writeHead(200, {
      "Content-Type": "application/json"
    });
    res.write(JSON.stringify(data[index]));
    res.end();
  } catch (e) {
    errorHandler(res, e);
  }
};

export const deleteBook = async (req, res) => {
  try {
    const id = getIdFromUrl(req.url);
    const index = data.findIndex(book => book.id === id);

    if (index !== -1) data.splice(index, 1);

    res.writeHead(200, {
      "Content-Type": "application/json"
    });
    res.write(JSON.stringify({ message: 'Book deleted' }));
    res.end();
  } catch (e) {
    errorHandler(res, e);
  }
};
