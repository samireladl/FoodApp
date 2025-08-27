import axios from "axios";

export const baseURL = "https://upskilling-egypt.com:3006/api/v1";
export const baseImgURL = "https://upskilling-egypt.com:3006/";

export const axiosInstance = axios.create({
  baseURL,
  headers: { Authorization: localStorage.getItem("token") },
});

// USERS_URLS
export const USERS_URLS = {
  GET_USERS:"/Users",
  LOGIN: "/Users/Login",
  FORGET_PASSWORD: "/Users/Reset/Request",
  RESET_PASSWORD: "/Users/Reset",
};

// CATEGORIES_URLS
export const CATEGORIES_URLS = {
  GET_ALL_CATEGORIES: "/Category",
  DELETE_CATEGORY: (id) => `/Category/${id}`,
  INSERT_CATEGORY: "/Category",
  UPDATE_CATEGORY: (id) => `/Category/${id}`,
};
