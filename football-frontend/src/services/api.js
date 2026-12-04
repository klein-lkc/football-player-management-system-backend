import axios from "axios";

const api =axios.create({
    baseUrl: import.meta.env.VITE_API_URL ?? "http://localhost:8080/api",
    timeout: 10000,
})