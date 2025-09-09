export function deleteTask({ res, database, id }) {
  if (!id) {
    return res.writeHead(400).end(JSON.stringify({ error: "ID não fornecido" }));
  }

  const taskExists = database.select("tasks").some(task => task.id === id);
  if (!taskExists) {
    return res.writeHead(404).end(JSON.stringify({ error: "Task não encontrada" }));
  }

  database.delete("tasks", id);
  return res.writeHead(200).end(JSON.stringify({ message: "Task removida com sucesso" }));
}
