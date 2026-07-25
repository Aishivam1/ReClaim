import axios from "axios";

const API = "http://localhost:5000/api/admin";

// ==================== DASHBOARD ====================
export const getAdminDashboard = async () => {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.get(`${API}/dashboard`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    return error.response?.data || { success: false, message: "Network error" };
  }
};

// ==================== USER MANAGEMENT ====================
export const getAllUsers = async (params = {}) => {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.get(`${API}/users`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params,
    });
    return response.data;
  } catch (error) {
    return error.response?.data || { success: false, message: "Network error" };
  }
};

export const updateUserRole = async (userId, role) => {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.put(
      `${API}/users/${userId}/role`,
      { role },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    return error.response?.data || { success: false, message: "Network error" };
  }
};

// ==================== REPORTS ====================
export const getReports = async (params = {}) => {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.get(`${API}/reports`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params,
    });
    return response.data;
  } catch (error) {
    return error.response?.data || { success: false, message: "Network error" };
  }
};

// ==================== CATEGORIES ====================
export const getCategories = async () => {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.get(`${API}/categories`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    return error.response?.data || { success: false, message: "Network error" };
  }
};

export const createCategory = async (categoryData) => {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.post(`${API}/categories`, categoryData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    return error.response?.data || { success: false, message: "Network error" };
  }
};

export const updateCategory = async (id, categoryData) => {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.put(`${API}/categories/${id}`, categoryData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    return error.response?.data || { success: false, message: "Network error" };
  }
};

export const deleteCategory = async (id) => {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.delete(`${API}/categories/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    return error.response?.data || { success: false, message: "Network error" };
  }
};