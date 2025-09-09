export async function update({ req, res, database, id }) {
  if (!id) {
    return res
      .writeHead(400)
      .end(JSON.stringify({ error: "ID não fornecido" }));
  }

  const { title, description } = req.body;

  // Validação: pelo menos um campo deve estar presente
  if (!title && !description) {
    return res
      .writeHead(400)
      .end(
        JSON.stringify({
          error:
            "Pelo menos um dos campos 'title' ou 'description' deve ser fornecido",
        })
      );
  }

  // Procura a task no banco
  const task = database.select("tasks").find((task) => task.id === id);

  if (!task) {
    return res
      .writeHead(404)
      .end(JSON.stringify({ error: "Task não encontrada" }));
  }

  // Atualiza apenas os campos fornecidos
  const updatedTask = {
    ...task,
    title: title ?? task.title,
    description: description ?? task.description,
    updated_at: new Date().toISOString(),
  };

  database.update("tasks", id, updatedTask);

  return res.writeHead(200).end(JSON.stringify(updatedTask));
}
