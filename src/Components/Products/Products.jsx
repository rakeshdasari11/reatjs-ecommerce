import "./Products.css";
import React, { useEffect, useState } from "react";
import productService from "../../services/productService";
import { useNavigate } from "react-router-dom";

export default function Products() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);

  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize] = useState(8);
  const [totalProducts, setTotalProducts] = useState(0);

  // load data
  const loadProducts = () => {
    productService
      .getProducts(pageIndex, pageSize)
      .then((res) => {
        setProducts(res.data.products);
        setTotalProducts(res.data.total);
      })
      .catch((err) => {
        console.error("Error fetching products:", err.message);
      });
  };

  // all brnads
  const loadBrands = () => {
    productService
      .getBrands()
      .then((res) => setBrands(res.data))
      .catch((err) => console.error("Brands error:", err.message));
  };

  // brand filter
  const handleBrandChange = (brand) => {
    // reset check selete one 
    setSelectedBrand(brand);

    productService
      .getProductsByBrand(brand, pageSize)
      .then((res) => {
        setProducts(res.data.products);
        setTotalProducts(res.data.total || res.data.products.length);
        setPageIndex(1);
      })
      .catch((err) => console.error("Brand product error:", err.message));
  };

  // Reload products on pagination only  not filtered
  useEffect(() => {
    if (!selectedBrand) {
      loadProducts();
    }
  }, [pageIndex]);

  // load brands 
  useEffect(() => {
    loadBrands();
  }, []);

  const addToCart = (item) => {
    debugger
    productService
      .addToCart(item._id, 1)
      .then(() => alert("Added to cart: " + item.title))
      .catch((err) => alert("Failed: " + err.message));
  };

  // View details (temporary navigation)
  const viewDetails = (id) => {
    alert("View Product: " + id);
    // navigate(`/product/${id}`);
  };

  return (
    <div className="products-container">
      {/* LEFT FILTERS */}
      <aside className="filter-box">
        <h3>Filter</h3>
        {/* BRAND FILTER */}
        <h4>Brands</h4>
        {brands.map((brand, index) => (
          <label key={index}>
            <input
              type="checkbox"
              checked={selectedBrand === brand}
              onChange={() => handleBrandChange(brand)}
            />
            {brand}
          </label>
        ))}

        {/* Clear Brand Filter */}
        {selectedBrand && (
          <button
            className="clear-filter"
            onClick={() => {
              setSelectedBrand(null);
              setPageIndex(1);
              loadProducts();
            }}
          >
            Clear Filter
          </button>
        )}
      </aside>
      {/* RIGHT PRODUCTS LIST */}
      <section className="product-list">
        {products.length === 0 && <p>Loading...</p>}
        {products.map((item) => (
          <div key={item._id} className="card">
            {/* PRODUCT IMAGE WITH FALLBACK */}
            <img
              src={
                item.thumbnail && item.thumbnail.trim() !== ""
                  ? item.thumbnail
                  : "https://i.imgur.com/GD9hC0F.png"
              }
              alt={item.title}
              className="product-img"
              onError={(e) => (e.target.src = "https://i.imgur.com/GD9hC0F.png")}
            />
            {/* TITLE */}
            <h4 className="product-title">{item.title}</h4>
            {/* STOCK */}
            {item.stock > 0 ? (
              <span className="instock">In Stock</span>
            ) : (
              <span className="outstock">Out of Stock</span>
            )}
            {/* PRICE */}
            <div className="price-box">
              <span className="current-price">
                {item.price.currency} {item.price.current}
              </span>
              <span className="old-price">
                {item.price.currency} {item.price.beforeDiscount}
              </span>
            </div>
            {/* ACTION BUTTONS */}
            <div className="card-buttons">
              <button className="btn-details" onClick={() => viewDetails(item._id)}>
                View Details
              </button>
              <button
                className="btn-cart"
                disabled={item.stock === 0}
                onClick={() => addToCart(item)}
              >
                <i className="fa-solid fa-cart-shopping"></i> Add to Cart
              </button>
            </div>
          </div>
        ))}
        {/* PAGINATION (hide when brand filter active) */}
        {!selectedBrand && (
          <div className="pagination">
            <button disabled={pageIndex === 1} onClick={() => setPageIndex(pageIndex - 1)}>
              ◀ Previous
            </button>
            <span className="page-number">Page {pageIndex}</span>
            <button
              disabled={pageIndex * pageSize >= totalProducts}
              onClick={() => setPageIndex(pageIndex + 1)}
            >
              Next ▶
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
