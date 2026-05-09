import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Auth
export const authAPI = {
  validateTable: (tableId: string) =>
    api.post("/auth/validate-table", { tableId }),
};

// Menu
export const menuAPI = {
  getCategories: () => api.get("/menu/categories"),
  getItems: (categoryId?: string) =>
    api.get("/menu/items", { params: { categoryId } }),
  getItemDetail: (itemId: string) => api.get(`/menu/items/${itemId}`),
};

// Orders
export const orderAPI = {
  createOrder: (data: any) => api.post("/orders", data),
  getOrder: (orderId: string) => api.get(`/orders/${orderId}`),
  updateOrder: (orderId: string, data: any) =>
    api.put(`/orders/${orderId}`, data),
  getTableOrders: (tableId: string) => api.get(`/orders/table/${tableId}`),
  completeOrder: (orderId: string) => api.post(`/orders/${orderId}/complete`),
};

// Checkout
export const checkoutAPI = {
  processPayment: (data: any) => api.post("/checkout/payment", data),
  getInvoice: (orderId: string) => api.get(`/checkout/invoice/${orderId}`),
};

export default api;
