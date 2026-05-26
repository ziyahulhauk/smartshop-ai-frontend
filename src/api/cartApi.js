import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// ➕ Add To Cart
export const addToCart = (data) =>
  API.post("/cart/add", data);

// 📦 Get Cart
export const getCart = (userId) =>
  API.get(`/cart/${userId}`);

// ❌ Remove Product
export const removeFromCart = (data) =>
  API.delete("/cart/remove", {
    data,
  });