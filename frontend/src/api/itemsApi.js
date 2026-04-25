import axios from "axios";

// TODO: After deploying your backend, replace this URL with your live backend URL
// Example: const BASE_URL = "https://your-app.onrender.com/api/items";
const BASE_URL = "https://merntest-production-e700.up.railway.app/api/items";

export const getAllItems = async () => {
  const response = await axios.get(BASE_URL);
  return response.data;
};

export const getItemById = async (id) => {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response.data;
};

export const createItem = async (itemData) => {
  const response = await axios.post(BASE_URL, itemData);
  return response.data;
};

export const updateItem = async (id, itemData) => {
  const response = await axios.put(`${BASE_URL}/${id}`, itemData);
  return response.data;
};

export const deleteItem = async (id) => {
  const response = await axios.delete(`${BASE_URL}/${id}`);
  return response.data;
};
