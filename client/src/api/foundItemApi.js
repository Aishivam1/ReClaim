const API_URL = "http://localhost:5000/api/found-items";

export const getFoundItems = async (params = {}) => {
  const query = new URLSearchParams();

  if (params.search) {
    query.append("search", params.search);
  }

  if (params.category) {
    query.append("category", params.category);
  }

  if (params.status) {
    query.append("status", params.status);
  }

  if (params.sort) {
    query.append("sort", params.sort);
  }

  if (params.page) {
    query.append("page", params.page);
  }

  const url = query.toString() ? `${API_URL}?${query.toString()}` : API_URL;

  const response = await fetch(url);

  const data = await response.json();

  return data;
};
export const getFoundItemById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);

  const data = await response.json();

  return data;
};
export const claimItem = async (id, claimData) => {
  const response = await fetch(`${API_URL}/${id}/claim`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(claimData),
  });

  const data = await response.json();

  return data;
};
export const updateClaim = async (id, formData) => {
  const response = await fetch(`${API_URL}/${id}/claim`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  return await response.json();
};
export const getMyClaims = async () => {
  try {
    const response = await fetch(
      "http://localhost:5000/api/found-items/my-claims",
    );

    return await response.json();
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
};
export const deleteClaim = async (id) => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/found-items/${id}/claim`,
      {
        method: "DELETE",
      },
    );

    return await response.json();
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
};
