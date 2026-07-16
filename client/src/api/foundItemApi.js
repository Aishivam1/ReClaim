const API_URL = "http://localhost:5000/api/found-items";

export const getFoundItems = async () => {
  const response = await fetch(API_URL);

  const data = await response.json();

  return data;
};