import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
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