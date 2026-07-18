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
