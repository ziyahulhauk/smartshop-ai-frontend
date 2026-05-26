import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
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