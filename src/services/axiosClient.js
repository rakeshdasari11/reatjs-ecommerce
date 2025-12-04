import axios from "axios";

const axiosClient = axios.create({
  baseURL: "https://api.everrest.educata.dev",
  headers: {
    "Content-Type": "application/json",
    accept: "*/*",
  },
});

// REQUEST: attach access token
axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// RESPONSE: auto refresh when token expired
axiosClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If access token expired
    if (
      error.response?.data?.errorKeys?.includes("errors.token_expired") &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem("refresh_token");

        // Call refresh token API
        const res = await axios.post(
          "https://api.everrest.educata.dev/auth/refresh",
          { refresh_token: refreshToken }
        );

        // Save new tokens
        localStorage.setItem("access_token", res.data.access_token);
        localStorage.setItem("refresh_token", res.data.refresh_token);

        // Retry original API
        originalRequest.headers.Authorization = "Bearer " + res.data.access_token;

        return axiosClient(originalRequest);
      } catch (err) {
        console.log("Refresh token expired. Logging out.");
        localStorage.clear();
        window.location.href = "/signin";
      }
    }

    return Promise.reject(error);
  }
);

export default axiosClient;
