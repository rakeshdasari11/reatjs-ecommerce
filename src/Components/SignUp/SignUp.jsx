import "./SignUp.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import authService from "../../services/authService";
import { jwtDecode } from "jwt-decode";


export default function SignUp() {
  const navigate = useNavigate();

  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });


  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    // clear  error when typing
    setErrors({ ...errors, [e.target.name]: "" });
  };

 
  const validate = () => {
    const newErrors = {};

    if (!values.name.trim()) {
      newErrors.name = "Full Name is required";
    }

    if (!values.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(values.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!values.password) {
      newErrors.password = "Password is required";
    }

    if (!values.confirmPassword) {
      newErrors.confirmPassword = "Confirm Password is required";
    } else if (values.password !== values.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = (e) => {
    debugger
    e.preventDefault();

    if (!validate()) return;
    debugger
    let staticPayload = {
      firstName: "John",
      lastName: "Doe",
      age: 30,
      email: "john@doe.com",
      address: "somewhere",
      zipcode: "0178",
      avatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=Jane",
      gender: "MALE",
      phone: "+995599123456",
      password: ""
    };

    const finalPayload = {
      ...staticPayload,           
      firstName: values.name,     
      email: values.email,
      password: values.password
    };
    debugger
    console.log("...", finalPayload);

    authService
      .signUp(finalPayload)
      .then((res) => {
        const data = res.data;

        localStorage.setItem("access_token", data.access_token);
        localStorage.setItem("refresh_token", data.refresh_token);
        const user = jwtDecode(data.access_token);
        localStorage.setItem("user", JSON.stringify(user));
        navigate("/");
      })
      .catch((error) => {
        // API error → show under password
        setErrors((prev) => ({
          ...prev,
          password: error.message || "Signup failed",
        }));
      });
  };

  return (
    <div className="auth-container">
      <form className="auth-box" onSubmit={handleRegister}>
        <h2>Create Account</h2>

        <label>Full Name</label>
        <input
          name="name"
          type="text"
          className={"form-control" + (errors.name ? " is-invalid" : "")}
          placeholder="Full Name"
          value={values.name}
          onChange={handleChange}
        />
        {errors.name && <div className="invalid-feedback">⚠ {errors.name}</div>}

        <label>Email Address</label>
        <input
          name="email"
          type="email"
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

        <label>Confirm Password</label>
        <input
          name="confirmPassword"
          type="password"
          className={
            "form-control" + (errors.confirmPassword ? " is-invalid" : "")
          }
          placeholder="Confirm Password"
          value={values.confirmPassword}
          onChange={handleChange}
        />
        {errors.confirmPassword && (
          <div className="invalid-feedback">⚠ {errors.confirmPassword}</div>
        )}

        <button className="auth-btn">Register</button>

        <p className="switch-text">
          Already have an account? <a href="/signin">Sign In</a>
        </p>
      </form>
    </div>
  );
}
