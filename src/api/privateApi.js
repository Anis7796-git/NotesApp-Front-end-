import axios from "axios";

const baseURL = "http://localhost:8081/api";

// Private API – token required
export const privateApi = (token) =>
  axios.create({
    baseURL,
    headers: { Authorization: `Bearer ${token}`,"Content-Type": "application/json", },
    withCredentials: true,
  });
