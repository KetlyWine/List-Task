import { randomUUID } from "node:crypto";

export function create({ req, res, database }) {
  const { title, description } = req.body;

  // Validação
  if (!title || !description) {
    return res.writeHead(400).end(
      JSON.stringify({ error: "Campos 'title' e 'description' são obrigatórios" })
    );
  }

  const task = {
    id: randomUUID(),
    title,
    description,
    completed_at: null,
    create_at: new Date(),
    update_at: new Date(),
  };

  database.insert("tasks", task);

  return res.writeHead(201).end(JSON.stringify(task));
}
