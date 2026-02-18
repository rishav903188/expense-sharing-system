import axios from "axios";

const API = axios.create({
  baseURL: "https://expense-sharing-system.onrender.com",
});

export default API;
