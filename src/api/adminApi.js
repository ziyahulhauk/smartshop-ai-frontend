import axios from "axios";

const API = axios.create({
  baseURL: "https://smartshop-ai-backend-8iff.onrender.com/api",
});

// ➕ Add Product
export const addProduct =
  (data) =>
    API.post(
      "/products/add",
      data,
      {
        headers: {
          "Content-Type":
            "multipart/form-data",
        },
      }
    );

// ❌ Delete Product
export const deleteProduct = (
  id
) => API.delete(`/products/${id}`);