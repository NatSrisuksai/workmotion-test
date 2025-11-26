import axios from "axios";

const API_URL = "http://localhost:3000/api";

export default {
  getAll(params) {
    return axios.get(`${API_URL}/products`, { params });
  },
  getById(id) {
    return axios.get(`${API_URL}/product/${id}`);
  },
  create(data) {
    return axios.post(`${API_URL}/product`, data);
  },
  update(id, data) {
    return axios.put(`${API_URL}/product/${id}`, data);
  },
  delete(id) {
    return axios.delete(`${API_URL}/product/${id}`);
  },
};
