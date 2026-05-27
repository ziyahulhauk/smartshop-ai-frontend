import axios from "axios";

const API = axios.create({
  baseURL: "https://smartshop-ai-backend-8iff.onrender.com/api",
});

export const askAI = (message) =>
  API.post("/ai/chat", {
    message,
  });