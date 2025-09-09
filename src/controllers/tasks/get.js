export function get({ req, res, database }) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const search = url.searchParams.get("search");

  let tasks = database.select("tasks");

  // Se mandar ?search=algumacoisa, filtrará
  if (search) {
    const lowerSearch = search.toLowerCase();

    tasks = tasks.filter(
      (task) =>
        task.title?.toLowerCase().includes(lowerSearch) ||
        task.description?.toLowerCase().includes(lowerSearch)
    );
  }

  return res.writeHead(200).end(JSON.stringify(tasks));
}
