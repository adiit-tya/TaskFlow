import api from "./api";

export async function getTasks(filters = {}) {
  const response = await api.get("/tasks", { params: filters });
  return response.data;
}

export async function getTaskStats() {
  const response = await api.get("/tasks/stats");
  return response.data;
}

export async function getTask(id) {
  const response = await api.get(`/tasks/${id}`);
  return response.data;
}

export async function createTask(task) {
  const response = await api.post("/tasks", task);
  return response.data;
}

export async function updateTask(id, task) {
  const response = await api.put(`/tasks/${id}`, task);
  return response.data;
}

export async function deleteTask(id) {
  const response = await api.delete(`/tasks/${id}`);
  return response.data;
}
