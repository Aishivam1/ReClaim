import axios from "axios";

const API = "http://localhost:5000/api/auth";

export const login = async (credentials) => {
  try {
    const response = await axios.post(`${API}/login`, credentials);

    return response.data;
  } catch (error) {
    return error.response.data;
  }
};