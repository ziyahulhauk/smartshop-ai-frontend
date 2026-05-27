import axios from "axios";

const API = axios.create({
  baseURL: "https://smartshop-ai-backend-8iff.onrender.com/api",
});

// 📝 Register
export const registerUser = (data) =>
  API.post("/auth/register", data);

// 🔐 Login
export const loginUser = (data) =>
  API.post("/auth/login", data);