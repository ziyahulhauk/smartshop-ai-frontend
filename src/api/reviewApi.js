import axios from "axios";

const API = axios.create({
  baseURL: "https://smartshop-ai-backend-8iff.onrender.com/api",
});

// ➕ Add Review
export const addReview = (
  data
) =>
  API.post(
    "/reviews/add",
    data
  );

// 📦 Get Reviews
export const getReviews = (
  productId
) =>
  API.get(
    `/reviews/${productId}`
  );