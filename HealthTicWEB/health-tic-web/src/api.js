// src/api.js
import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/users/"; // ton backend

// Inscription
export const registerUser = async (username, email, password) => {
  const response = await axios.post(`${API_URL}register/`, { username, email, password });
  return response.data;
};

// Connexion
export const loginUser = async (email, password) => {
  const response = await axios.post(`${API_URL}login/`, { email, password });
  return response.data;
};

// Ajouter le token aux requêtes sécurisées
export const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return { Authorization: `Token ${token}` };
};
