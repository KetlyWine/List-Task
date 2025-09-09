import { routes } from "../routes/index.js";
import { Database } from "../database/database.js";

const database = new Database();

export function routeHandler(req, res) {
  const pathname = new URL(req.url, `http://${req.headers.host}`).pathname;

  const route = routes.find(route => {
    if (!route.path.includes(":")) {
      // Rota sem parâmetro dinâmico
      return route.method === req.method && route.path === pathname;
    }

    // Para rotas com parâmetros dinâmicos
    // Ex: /tasks/:id/complete
    const routeSegments = route.path.split("/").filter(Boolean);
    const pathSegments = pathname.split("/").filter(Boolean);

    if (routeSegments.length !== pathSegments.length) return false;
    if (route.method !== req.method) return false;

    // Compara segmentos
    return routeSegments.every((seg, i) => seg.startsWith(":") || seg === pathSegments[i]);
  });

  if (!route) {
    return res.writeHead(404).end(JSON.stringify({ error: "Rota não encontrada" }));
  }

  // Extrai os parâmetros dinamicamente
  const params = {};
  const routeSegments = route.path.split("/").filter(Boolean);
  const pathSegments = pathname.split("/").filter(Boolean);

  routeSegments.forEach((seg, i) => {
    if (seg.startsWith(":")) {
      const key = seg.slice(1);
      params[key] = pathSegments[i];
    }
  });

  // Passa req, res, database e params para o controller
  return route.controller({ req, res, database, ...params });
}
