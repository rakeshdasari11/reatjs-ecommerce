import axiosClient from "./axiosClient";

const authService = {
  signIn: (email, password) =>
    axiosClient.post("/auth/sign_in", { email, password }),

  signUp: (payload) =>
    axiosClient.post("/auth/sign_up",  payload),
};

export default authService;
