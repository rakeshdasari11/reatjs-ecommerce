import axiosClient from "./axiosClient";

const cartService = {
  getCart: () => axiosClient.get("/shop/cart"),


  updateQuantity: (id, quantity) =>
    axiosClient.patch("/shop/cart/product", {
      id,
      quantity,
    }),


  deleteItem: (id) =>
    axiosClient.delete("/shop/cart/product", {
      data: { id },
    }),
  checkout: () =>
    axiosClient.post("/shop/cart/checkout"),

  clearCart: () => axiosClient.delete("/shop/cart"),

};


export default cartService;
