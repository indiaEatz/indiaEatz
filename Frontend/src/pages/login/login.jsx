
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";
import { loginSchema } from "../../utils/schemas";
import { useFormik } from "formik";

const initialValues = {
  email: "",
  password: "",
};

function Login() {
const navigate = useNavigate();
  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: loginSchema,

    onSubmit: async (values, { setFieldError }) => {

      // Backend login integration will be added here.

     try {
  const response = await fetch(
    "http://127.0.0.1:5000/api/users/login",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: values.email,
        password: values.password,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    setFieldError("password", data.message || "Login failed");
    return;
  }

  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));

  alert(data.welcome_message);
  navigate("/");

} catch (error) {
  setFieldError("password", "Unable to connect to server");
}
    },
  });

  return (
    <div className="login-page">

      <div className="login-card">

        <div className="login-logo">
          <h1>India<span>Eatz</span></h1>
          <p>Welcome Back!</p>
        </div>

        <h2>Login to Your Account</h2>

        <p className="login-description">
          Enjoy delicious food with IndiaEatz.
          Enjoy delicious food with IndiaEatz.
        </p>

        <form onSubmit={formik.handleSubmit} noValidate>

          {/* Email Field */}
          <div className="login-input-group">

            <label htmlFor="email">Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              name="email"
              id="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />

            {formik.touched.email && formik.errors.email && (
              <p className="error">
                {formik.errors.email}
              </p>
            )}

          </div>

          {/* Password Field */}
          <div className="login-input-group">

            <label htmlFor="password">Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              name="password"
              id="password"
              value={formik.values.password}
              onChange={(e) => {
                formik.handleChange(e);

                // Clear previous incorrect password error
                if (formik.errors.password === "Incorrect password") {
                  formik.setFieldError("password", undefined);
                }
              }}
              onBlur={formik.handleBlur}
            />

            {formik.touched.password && formik.errors.password && (
              <p className="error">
                {formik.errors.password}
              </p>
            )}

          </div>

          {/* Remember Me and Forgot Password */}
          <div className="login-options">

            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <a href="#forgot-password">
              Forgot Password?
            </a>

          </div>

          {/* Login Button */}
          <button type="submit" className="login-btn">
            Login
          </button>

        </form>

        {/* Register Link */}
        <div className="login-register-link">
          Don't have an account?
          <Link to="/register"> Register Now</Link>
        </div>

      </div>

    </div>
  );
}

export default Login;
