import axios from "axios";

const API = "http://localhost:5000/api/staff";

export const getDashboard = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.get(`${API}/dashboard`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

