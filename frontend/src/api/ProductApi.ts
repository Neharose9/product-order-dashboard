import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

export const getProducts = async () => {
  const response = await axios.get(
    `${API_URL}/products`
  );

  return response.data;
};

export const addProduct = async (
  product: any
) => {
  const response = await axios.post(
    `${API_URL}/products`,
    product
  );

  return response.data;
};

export const updateProduct = async (
  id: number,
  product: any
) => {
  const response = await axios.put(
    `${API_URL}/products/${id}`,
    product
  );

  return response.data;
};