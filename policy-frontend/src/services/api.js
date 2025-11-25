// src/services/api.js
import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

export const uploadPDF = (file) => {
    const formData = new FormData();
    formData.append("file", file);

    return API.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
};

export const analyzePDF = (file) => {
    const formData = new FormData();
    formData.append("file", file);

    return API.post("/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
};

export const fetchHistory = () => API.get("/history");
