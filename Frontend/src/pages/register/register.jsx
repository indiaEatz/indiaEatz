
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./register.css";
import { registerSchema } from "../../utils/schemas";
import { useFormik } from "formik";

const initialValues = {
  name: "",
  email: "",
  phone: "",
  pincode: "",
  role: "",
  password: "",
  confirmPassword: "",
};

const Register = () => {
  const [alertData, setAlertData] = useState(null);

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: registerSchema,

    onSubmit: (values) => {
      // Frontend demo registration
      console.log("Registration successful:", values);

      setAlertData({
        type: "success",
        title: "Registration Successful!",
        message: `Welcome to IndiaEatz, ${values.name}! Your details have been validated.`,
      });
    },
  });

  const handleRegisterSubmit = async (event) => {
    event.preventDefault();

    const errors = await formik.validateForm();

    if (Object.keys(errors).length > 0) {
      formik.setTouched({
        name: true,
        email: true,
        phone: true,
        password: true,
        confirmPassword: true,
      });

      setAlertData({
        type: "error",
        title: "Registration Failed!",
        message: "Please check all fields and correct the highlighted errors.",
      });

      return;
    }

    formik.handleSubmit(event);
  };

  return (
    <div className="register-page">

      {/* CUSTOM ALERT POPUP */}
      {alertData && (
        <div className="custom-alert-overlay">
          <div className="custom-alert">

            <div className={`alert-icon ${alertData.type}`}>
              {alertData.type === "success" ? "✓" : "✕"}
            </div>

            <h2>{alertData.title}</h2>

            <p>{alertData.message}</p>

            <button
              type="button"
              className="alert-ok-btn"
              onClick={() => setAlertData(null)}
            >
              OK
            </button>

          </div>
        </div>
      )}

      <div className="register-card">

        {/* <div className="register-logo">
          <h1>India<span>Eatz</span></h1>
          <p>Join Our Food Community!</p>
        </div> */}
        <div className="login-logo">
          <h1>India<span>Eatz</span></h1>
          <p>Welcome Back!</p>
        </div>

        <h2>Create Your Account</h2>

        <p className="register-description">
          Register now and explore delicious Indian food.
        </p>

        <form onSubmit={handleRegisterSubmit} noValidate>

          {/* Full Name */}
          <div className="register-input-group">
            <label htmlFor="name" className="input-label">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              name="name"
              id="name"
              autoComplete="off"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />

            {formik.touched.name && formik.errors.name && (
              <p className="error">{formik.errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div className="register-input-group">
            <label htmlFor="email" className="input-label">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              name="email"
              id="email"
              autoComplete="off"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />

            {formik.touched.email && formik.errors.email && (
              <p className="error">{formik.errors.email}</p>
            )}
          </div>

          {/* Phone */}
          <div className="register-input-group">
            <label htmlFor="phone" className="input-label">
              Phone Number
            </label>

            <input
              type="tel"
              placeholder="Enter your phone number"
              name="phone"
              id="phone"
              autoComplete="off"
              value={formik.values.phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />

            {formik.touched.phone && formik.errors.phone && (
              <p className="error">{formik.errors.phone}</p>
            )}
          </div>

          {/* Pincode */}
          <div className="register-input-group">
            <label htmlFor="pincode" className="input-label">
              Pincode
            </label>

            <input
              type="text"
              placeholder="Enter 6-digit pincode"
              name="pincode"
              id="pincode"
              maxLength="6"
              autoComplete="postal-code"
              value={formik.values.pincode}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />

            {formik.touched.pincode && formik.errors.pincode && (
              <p className="error">{formik.errors.pincode}</p>
            )}
          </div>

          {/* Register As */}
          <div className="register-input-group">
            <label className="input-label">
              Register As
            </label>

            <div className="role-options">

              <label
                className={`role-option ${formik.values.role === "customer" ? "selected" : ""
                  }`}
              >
                <input
                  type="radio"
                  name="role"
                  value="customer"
                  checked={formik.values.role === "customer"}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                <span>Customer</span>
              </label>

              <label
                className={`role-option ${formik.values.role === "seller" ? "selected" : ""
                  }`}
              >
                <input
                  type="radio"
                  name="role"
                  value="seller"
                  checked={formik.values.role === "seller"}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                <span>Seller</span>
              </label>

            </div>

            {formik.touched.role && formik.errors.role && (
              <p className="error">{formik.errors.role}</p>
            )}
          </div>

          {/* Password */}
          <div className="register-input-group">
            <label htmlFor="password" className="input-label">
              Password
            </label>

            <input
              type="password"
              placeholder="Create a password"
              name="password"
              id="password"
              autoComplete="new-password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />

            {formik.touched.password && formik.errors.password && (
              <p className="error">{formik.errors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="register-input-group">
            <label htmlFor="confirmPassword" className="input-label">
              Confirm Password
            </label>

            <input
              type="password"
              placeholder="Confirm your password"
              name="confirmPassword"
              id="confirmPassword"
              autoComplete="new-password"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />

            {formik.touched.confirmPassword &&
              formik.errors.confirmPassword && (
                <p className="error">
                  {formik.errors.confirmPassword}
                </p>
              )}
          </div>

          <button type="submit" className="register-btn">
            Create Account
          </button>

        </form>

        <div className="register-login-link">
          Already have an account?
          <Link to="/login"> Login Now</Link>
        </div>

      </div>
    </div>
  );
};

export default Register;
