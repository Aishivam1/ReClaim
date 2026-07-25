import axios from "axios";

const API = "http://localhost:5000/api/found-items";

export const getPublicCategories = async () => {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.get(`${API}/categories`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    return error.response?.data || {
      success: false,
      message: "Failed to load categories",
    };
  }
};