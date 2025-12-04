import "./Cart.css";
import { useEffect, useState } from "react";
import cartService from "../../services/cartService";
import { useCart } from "../../services/CartContext"; // to update header cou t

export default function Cart() {
    const [cart, setCart] = useState(null);
    const { loadCart } = useCart(); // count update 

    // Load cart
    const loadCartData = () => {
        debugger
        cartService.getCart().then((res) => {
            setCart(res.data);
            loadCart(); // update nav count
        });
    };

    useEffect(() => {
        loadCartData();
    }, []);

    if (!cart) return <p className="loading">Loading...</p>;

 
    const changeQuantity = (productId, qty) => {
        debugger
        cartService
            .updateQuantity(productId, qty)
            .then(() => loadCartData())
            .catch((err) => console.error("Qty error:", err.message));
    };


    const removeItem = (productId) => {
        cartService
            .deleteItem(productId)
            .then(() => loadCartData())
            .catch((err) => console.error("Delete error:", err.message));
    };

    const handleCheckout = () => {
        cartService
            .checkout()
            .then(() => {
                alert("Checkout successful!");
                loadCartData();
            })
            .catch((err) => {
                alert("Checkout failed: " + err.message);
            });
    };

    const handleClearCart = () => {
        cartService
            .clearCart()
            .then(() => {
                alert("Cart cleared successfully!");
                loadCartData();
            })
            .catch((err) => {
                alert("Failed to clear cart: " + err.message);
            });
    };


    return (
        <div className="cart-page">
            <h2 className="cart-heading">
                <i className="fa-solid fa-cart-shopping"></i> Your Cart
            </h2>

            <div className="cart-grid">
                {/* left side */}
                <div className="cart-items">
                    {cart.products.map((item) => (
                        <div className="cart-card" key={item.productId}>
                            <div className="cart-left">
                                <div className="cart-img-box">
                                    <img
                                        src="https://via.placeholder.com/80"
                                        alt="product"
                                        className="cart-img"
                                    />
                                </div>

                                <div>
                                    {/* <h4 className="cart-title">{item.productId}</h4> */}
                                    <div className="cart-price">${item.pricePerQuantity}</div>
                                </div>
                            </div>

                            <div className="cart-right">
                                <div className="qty-box">
                                    <button
                                        className="qty-btn"
                                        onClick={() => changeQuantity(item.productId, item.quantity - 1)}
                                    >
                                        −
                                    </button>

                                    <span className="qty-value">{item.quantity}</span>

                                    <button
                                        className="qty-btn"
                                        onClick={() => changeQuantity(item.productId, item.quantity + 1)}
                                    >
                                        +
                                    </button>
                                </div>

                                <button
                                    className="delete-btn"
                                    onClick={() => removeItem(item.productId)}
                                >
                                    <i className="fa-solid fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* right order */}
                <div className="cart-summary">
                    <h3>Order Summary</h3>

                    <div className="summary-row">
                        <span>Total Items:</span>
                        <strong>{cart.total.products}</strong>
                    </div>

                    <div className="summary-row">
                        <span>Total Price:</span>
                        <strong>${cart.total.price.current}</strong>
                    </div>

                    <button className="summary-btn checkout" onClick={handleCheckout}>
                        Checkout
                    </button>

                    <button
                        className="summary-btn clear"
                        onClick={handleClearCart}
                    >
                        Clear Cart
                    </button>

                </div>
            </div>
        </div>
    );
}
