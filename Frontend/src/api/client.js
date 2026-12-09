import axios from "axios";
import { API_BASE_URL } from "./config";

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  withCredentials: true,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    const backendMessage =
      error.response?.data?.message ||
      error.response?.data?.error;

    const message =
      backendMessage ||
      (error.code === "ECONNABORTED"
        ? "The request timed out. Please try again."
        : error.response
          ? `Request failed (${error.response.status}).`
          : "Unable to connect to the LOOP server.");

    error.userMessage = message;
    error.message = message;
    return Promise.reject(error);
  }
);

export default client;
