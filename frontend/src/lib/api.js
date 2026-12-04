import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:5000",
  timeout: 10000
});

export async function fetchProducts({ category = "All", search = "" } = {}) {
  const response = await api.get("/api/products", { params: { category, search } });
  return response.data.data;
}

export async function fetchProduct(id) {
  const response = await api.get(`/api/products/${id}`);
  return response.data.data;
}
