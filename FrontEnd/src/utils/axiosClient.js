import axios from "axios";

const axiosClient = axios.create({
  // baseURL: "http://localhost:1111",
  // baseURL: "http://localhost:1717",
  // baseURL:"http://ctf.shipflow.in",
  baseURL:"https://ctf.shipflow.in",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosClient;
