
import React from "react";
import { Link } from "react-router-dom";
import "./register.css";
import { registerSchema } from "../../utils/schemas";
import { useFormik } from "formik";

const initialValues = {
  name: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

const Register = () => {

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: registerSchema,

    onSubmit: (values) => {
      console.log(
        "🚀 ~ file: register.jsx ~ line 18 ~ Register ~ values",
        values
      );
    },
  });

  return (
    <div className="register-page">
      <div className="register-card">

        <div className="register-logo">
          <h1>India<span>Eatz</span></h1>
          <p>Join Our Food Community!</p>
        </div>

        <h2>Create Your Account</h2>

        <p className="register-description">
          Register now and explore delicious Indian food.
        </p>

        <form onSubmit={formik.handleSubmit}>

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
