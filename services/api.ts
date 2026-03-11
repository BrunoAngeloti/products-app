import axios from "axios";

export const API_URL = "https://products-api-1-cchi.onrender.com";

export const api = axios.create({
  baseURL: API_URL,
});