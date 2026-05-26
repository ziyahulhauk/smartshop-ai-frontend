import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const createOrder =
  (amount) =>
    API.post(
      "/payment/create-order",
      {
        amount,
      }
    );