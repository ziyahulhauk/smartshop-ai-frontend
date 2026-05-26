import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getProducts = (
  search = "",
  category = ""
) =>
  API.get(
    `/products?search=${search}&category=${category}`
  );

export const getProduct = (id) =>
  API.get(`/products/${id}`);
export const searchProducts = (
  query
) =>
  API.get(
    `/products?search=${query}`
  );