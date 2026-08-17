import axiosService from "../api/axiosService";

export const getAllProductsAPI = async () => {
  return await axiosService("GET", "/products", {});
};

export const getProductByIdAPI = async (id) => {
  return await axiosService("GET", `/products/${id}`, {});
};

export const addProductAPI = async (productDetails) => {
  return await axiosService("POST", "/products", productDetails);
};

export const editProductAPI = async (id, productDetails) => {
  return await axiosService("PUT", `/products/${id}`, productDetails);
};

export const deleteProductAPI = async (id) => {
  return await axiosService("DELETE", `/products/${id}`, {});
};

export const getAllOrdersAPI = async () => {
  return await axiosService("GET", "/orders", {});
};

export const createOrderAPI = async (orderDetails) => {
  return await axiosService("POST", "/orders", orderDetails);
};
