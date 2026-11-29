import { HttpError } from "../errors/http.error.js";

/**
 * Handles the error response
 *
 * @param {Object} res Node.js response object
 * @param {Error} err Custom HttpError object, or any unexpected error
 *
 * @returns
 */
export const errorHandler = (res, err = new HttpError('An error has occurred', 500)) => {
  console.error(err);

  const isHttpError = err instanceof HttpError;

  res.writeHead(isHttpError ? err.statusCode : 500, {
    "Content-Type": "application/json"
  });
  res.write(JSON.stringify({ error: isHttpError ? err.message : 'Server error' }));
  res.end();
};
