/**
 * Extension de la classe Error pour les erreurs HTTP, avec un message et un code de statut.
 * 
 * @param {string} message 
 * @param {number} statusCode  
 */
export class HttpError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
};

