import axios from "axios";

const API = axios.create({
  baseURL: "https://smartshop-ai-backend-8iff.onrender.com/api",
});

export const getProducts = () =>
  API.get("/products");

export const getOrders = (
  userId
) =>
  API.get(`/orders/${userId}`);