import api from "../services/api";

// Example: fetch items from the API
export const getItems = async () => {
  const response = await api.get("/items");
  return response.data;
};

// Example: create a new item
export const createItem = async (payload: Record<string, unknown>) => {
  const response = await api.post("/items", payload);
  return response.data;
};

// Example: update an item
export const updateItem = async (id: string, payload: Record<string, unknown>) => {
  const response = await api.put(`/items/${id}`, payload);
  return response.data;
};

// Example: delete an item
export const deleteItem = async (id: string) => {
  const response = await api.delete(`/items/${id}`);
  return response.data;
};
