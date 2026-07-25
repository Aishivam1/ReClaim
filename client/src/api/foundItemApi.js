import axios from "axios";
const api = axios.create({
  baseURL: "http://localhost:5000/api/found-items",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const createFoundItem = async (itemData) => {
  try {
    const response = await api.post("/", itemData);

    return response.data;
  } catch (error) {
    return error.response.data;
  }
};
export const getFoundItems = async (params = {}) => {
  try {
    const response = await api.get("/", {
      params,
    });

    return response.data;
  } catch (error) {
    return error.response.data;
  }
};
export const getFoundItemById = async (id) => {
  try {
    const response = await api.get(`/${id}`);

    return response.data;
  } catch (error) {
    return error.response.data;
  }
};
export const claimItem = async (id, claimData) => {
  try {
    const response = await api.post(`/${id}/claim`, claimData);

    return response.data;
  } catch (error) {
    return error.response.data;
  }
};
export const updateClaim = async (id, formData) => {
  try {
    const response = await api.put(`/${id}/claim`, formData);

    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

export const getMyClaims = async () => {
  try {
    const response = await api.get("/my-claims");

    return response.data;
  } catch (error) {
    return error.response.data;
  }
};
export const deleteClaim = async (id) => {
  try {
    const response = await api.delete(`/${id}/claim`);

    return response.data;
  } catch (error) {
    return error.response.data;
  }
};
export const updateFoundItem = async (id, itemData) => {
  try {
    const response = await api.put(`/${id}`, itemData);

    return response.data;
  } catch (error) {
    return error.response.data;
  }
};
export const deleteFoundItem = async (id) => {
  try {
    const response = await api.delete(`/${id}`);

    return response.data;
  } catch (error) {
    return (
      error.response?.data || {
        success: false,
        message: "Something went wrong",
      }
    );
  }
};
// ... (your existing code)

// Approve a claim (Staff/Admin)
export const approveClaim = async (id) => {
  try {
    const response = await api.put(`/${id}/approve`);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

// Reject a claim (Staff/Admin)
export const rejectClaim = async (id) => {
  try {
    const response = await api.put(`/${id}/reject`);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

// Deliver a claimed item (Staff/Admin)
export const deliverClaim = async (id) => {
  try {
    const response = await api.put(`/${id}/deliver`);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};
