import "./SignIn.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import authService from "../../services/authService";
import { jwtDecode } from "jwt-decode";
import { useCart } from "../../services/CartContext";

export default function SignIn() {
  const navigate = useNavigate();
  const { loadCart, setCartCount } = useCart();

  const [values, setValues] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  // input chnage
  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });

    // clear error when typing
    setErrors({ ...errors, [e.target.name]: "" });
  };

  //  VALIDATION
  const validate = () => {
    let newErrors = {};

    if (!values.email) {
      newErrors.email = "Email is required";
    }

    if (!values.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // login
  const handleLogin = (e) => {
    debugger
    e.preventDefault();

    if (!validate()) return;

    authService
      .signIn(values.email, values.password)
      .then((res) => {
        const data = res.data;
        // Save tokens
        localStorage.setItem("access_token", data.access_token);
        localStorage.setItem("refresh_token", data.refresh_token);
        debugger
        const user = jwtDecode(data.access_token);
        localStorage.setItem("user", JSON.stringify(user));
        setCartCount(0);
        loadCart();
        navigate("/");
      })
      .catch((error) => {
        // axios interceptor  formats the message
        setErrors((prev) => ({
          ...prev,
          password: error.message,
        }));
      });
  };

  return (
    <div className="auth-container">
      <form className="auth-box" onSubmit={handleLogin}>
        <h2>Sign In</h2>

        <label>Email</label>
        <input
          name="email"
          type="text"
          className={"form-control" + (errors.email ? " is-invalid" : "")}
          placeholder="Email Address"
          value={values.email}
          onChange={handleChange}
        />
        {errors.email && (
          <div className="invalid-feedback">⚠ {errors.email}</div>
        )}


        <label>Password</label>
        <input
          name="password"
          type="password"
          className={"form-control" + (errors.password ? " is-invalid" : "")}
          placeholder="Password"
          value={values.password}
          onChange={handleChange}
        />
        {errors.password && (
          <div className="invalid-feedback">⚠ {errors.password}</div>
        )}

        <button className="auth-btn">Login</button>

        <p className="switch-text">
          Don't have an account? <a href="/signup">Create Account</a>
        </p>
      </form>
    </div>
  );
}
