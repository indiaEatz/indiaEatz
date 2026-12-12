
import React from "react";
import { Link } from "react-router-dom";
import "./login.css";
import { loginSchema } from "../../utils/schemas";
import { useFormik } from "formik";

const initialValues = {
  email: "",
  password: "",
};

function Login() {

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: loginSchema,

    onSubmit: async (values, { setFieldError }) => {

      // Backend login integration will be added here.

      // Temporary example for testing
      const isPasswordCorrect = false;

      if (!isPasswordCorrect) {
        setFieldError("password", "Incorrect password");
      } else {
        console.log("Login successful", values);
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
