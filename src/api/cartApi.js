import axios from "axios";

const API = axios.create({
  baseURL: "https://smartshop-ai-backend-8iff.onrender.com/api",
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