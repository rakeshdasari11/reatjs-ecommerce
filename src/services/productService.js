import axiosClient from "./axiosClient";

const productService = {
  getProducts: (page_index = 1, page_size = 10) =>
    axiosClient.get("/shop/products/all", {
      params: { page_index, page_size },
    }),

  getBrands: () => axiosClient.get("/shop/products/brands"),

  getProductsByBrand: (brand, page_size = 10) =>
    axiosClient.get(`/shop/products/brand/${brand}`, {
      params: { page_size },
    }),

  addToCart: (id, quantity = 1) =>
    axiosClient.patch("/shop/cart/product", {
      id,
      quantity,
    }),
};

export default productService;
