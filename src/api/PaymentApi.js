import axios from "axios";

const API = axios.create({
  baseURL: "https://smartshop-ai-backend-8iff.onrender.com/api",
});

export const createOrder =
  (amount) =>
    API.post(
      "/payment/create-order",
      {
        amount,
      }
    );