
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";
import Navbar from "./components/navbar/navbar";

import Home from "./pages/home/home";
import { About } from "./pages/about/about";
import Menu from "./pages/menu/menu";
import { Contact } from "./pages/contact/contact";
import Login from "./pages/login/login";
import Register from "./pages/register/register";
import CardDetail from "./pages/cart-detail/cart-detail";
import Cart from "./pages/cart/cart";
import Checkout from "./pages/checkout/checkout";
import OrderHistory from "./pages/order-history/order-history";
import Wishlist from "./pages/wishlist/wishlist";
import Footer from "./components/footer/footer";

import { CartProvider } from "./context/cart-context";
import Product from "./pages/product/product";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
      <ScrollToTop />
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Product />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/card-detail" element={<CardDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-history" element={<OrderHistory />} />
          <Route path="/wishlist" element={<Wishlist />} />
          {/* <Route path="/product" element={<Product />} /> */}
        </Routes>
        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
