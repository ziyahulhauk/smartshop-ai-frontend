import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getProducts = () =>
  API.get("/products");

export const getOrders = (
  userId
) =>
  API.get(`/orders/${userId}`);