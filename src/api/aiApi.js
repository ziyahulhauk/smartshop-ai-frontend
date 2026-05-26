import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const askAI = (message) =>
  API.post("/ai/chat", {
    message,
  });