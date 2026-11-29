import { HttpError } from "../errors/http.error.js";

/**
 * Reads the body of the request and parses it as JSON
 *
 * @param {*} req Node.js request object
 *
 * @returns {Promise<*>} Parsed body
 */
export const readJson = (req) => {
  return new Promise((resolve, reject) => {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk;
    });

    req.on('end', () => {
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new HttpError('Invalid JSON', 400));
      }
    });

    req.on('error', reject);
  });
};

/**
 * Extracts the id from the url. Supports only simple paths like /api/v1/books/1
 *
 * @param {string} url
 *
 * @returns {number}
 */
export const getIdFromUrl = (url) => {
  if (!url) return null;
  if (typeof url !== 'string') return null;
  if (!url.match(/[0-9]/i)) return null;

  const urlParts = url.split('?')[0].split('/');

  return parseInt(urlParts[urlParts.length - 1], 10);
};
