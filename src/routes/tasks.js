import { create } from "../controllers/tasks/create.js";
import { get } from "../controllers/tasks/get.js";
import { update } from "../controllers/tasks/update.js";
import { deleteTask } from "../controllers/tasks/deleteTask.js";
import { toggleComplete } from "../controllers/tasks/toggleComplete.js";

export const tasks = [
  {
    method: "POST",
    path: "/tasks",
    controller: create,
  },
  {
    method: "GET",
    path: "/tasks",
    controller: get,
  },
  {
    method: "PUT",
    path: "/tasks/:id",
    controller: update,
  },
  {
    method: "DELETE",
    path: "/tasks/:id",
    controller: deleteTask,
  },
  {
    method: "PATCH",
    path: "/tasks/:id/complete",
    controller: toggleComplete,
  }
];
