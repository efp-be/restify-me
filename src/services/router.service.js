import { routes } from "../routes/books.routes.js";
import { getIdFromUrl } from "../utils/req.utils.js";

/**
 * Reçoit une requête entrante avec les objets req (request) et res (response).
 *
 * A partir de cette requête entrante, et de la définition des routes, le router va récupérer
 * la route qui correspond à la requête entrante.
 *
 * Si aucune route n'est trouvée, alors le router retourne une réponse avec un statusCode 404.
 *
 * Si une route est trouvée, alors le router exécute le controller associé à la route en lui passant les objets req et res.
 *
 * @param {*} req
 * @param {*} res
 *
 * @returns
 */
export const router = (req, res) => {
  const { url, method } = req; // Je récupère ce dont j'ai besoin sur la requête entrante

  const id = getIdFromUrl(url); // Je récupère l'id dynamique de la route s'il existe

  // Je parse le tableau de routes pour trouver celle qui correspond à l'url (version comprise) et à la méthode / verbe de la requête entrante SANS les query params
  const route = routes.find(route => `/api/${route.version}/${route.path}`.replace(':id', id) === url.split('?')[0]
    && route.method === method
  );

  // Si j'ai trouvé une route, alors j'exécute le controller associé à la route en lui passant les objets req et res
  if (route) {
    route.controller(req, res);
    return;
  }

  // Si aucune route n'a été trouvée, alors je retourne une réponse avec un statusCode 404
  res.writeHead(404, {
    "Content-Type": "application/json",
  });

  res.write(JSON.stringify({ error: 'Route not found' }));
  res.end();
};
