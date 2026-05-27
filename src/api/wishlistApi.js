import axios from "axios";

const API = axios.create({
  baseURL: "https://smartshop-ai-backend-8iff.onrender.com/api",
});

// ❤️ Add
export const addWishlist =
  (data) =>
    API.post(
      "/wishlist/add",
      data
    );

// 📦 Get
export const getWishlist =
  (userId) =>
    API.get(
      `/wishlist/${userId}`
    );

// ❌ Remove
export const removeWishlist =
  (data) =>
    API.delete(
      "/wishlist/remove",
      {
        data,
      }
    );