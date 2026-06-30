import axios from "axios";

const API_URL = "http://localhost:5000/api";

const getToken = () => localStorage.getItem("manod_token");

export const fetchAllRoles = async () => {
  try {
    const token = getToken();
    const res = await axios.get(`${API_URL}/roles`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (err) {
    console.warn("Roles module not available, returning empty list");
    return [];
  }
};