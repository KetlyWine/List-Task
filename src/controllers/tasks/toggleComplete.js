export function toggleComplete({ res, database, id }) {
  if (!id) {
    return res.writeHead(400).end(JSON.stringify({ error: "ID não fornecido" }));
  }

  // Procura a task
  const task = database.select("tasks").find(task => task.id === id);

  if (!task) {
    return res.writeHead(404).end(JSON.stringify({ error: "Task não encontrada" }));
  }

  // Alterna o estado de completude
  const updatedTask = {
    ...task,
    completed_at: task.completed_at ? null : new Date().toISOString(),
    update_at: new Date().toISOString(),
  };

  database.update("tasks", id, updatedTask);

  return res.writeHead(200).end(JSON.stringify(updatedTask));
}
