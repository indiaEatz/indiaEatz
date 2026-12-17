
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/cart-context";

import {
    cardData,
    nonVegData,
    fastFoodData,
} from "../../components/card/cards";

import "./product.css";

function Product() {
    const navigate = useNavigate();

    const { addToCart, toggleWishlist, isWishlisted } = useCart();

    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    const allProducts = useMemo(
        () => [
            ...cardData.map((product) => ({
                ...product,
                category: "Veg",
            })),
            ...nonVegData.map((product) => ({
                ...product,
                category: "Non-Veg",
            })),
            ...fastFoodData.map((product) => ({
                ...product,
                category: "Fast Food",
            })),
        ],
        []
    );

    const filteredProducts = allProducts.filter((product) => {
        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    const handleViewDetails = (product) => {
        navigate("/cart-detail", {
            state: { product },
        });
    };

    const handleAddToCart = (product) => {
        addToCart({ ...product, quantity: 1 });
    };

    const handleOrderNow = (product) => {
        addToCart({ ...product, quantity: 1 });
        navigate("/checkout");
    };

    return (
        <div className="catalog-page">

            <div className="catalog-container">

                {/* Heading */}
                <div className="catalog-heading">
                    <h2>Our Delicious Products</h2>
                    <p>Discover something delicious for every craving.</p>
                </div>

                {/* Search */}
                <div className="catalog-search">
                    <input
                        type="text"
                        placeholder="Search delicious food..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {/* Categories */}
                <div className="catalog-filters">
                    {["All", "Veg", "Non-Veg", "Fast Food"].map((category) => (
                        <button
                            key={category}
                            type="button"
                            className={
                                selectedCategory === category ? "selected" : ""
                            }
                            onClick={() => setSelectedCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <p className="catalog-count">
                    Showing {filteredProducts.length} products
                </p>

                {/* Product Grid */}
                <div className="catalog-grid">

                    {filteredProducts.length > 0 ? (
                        filteredProducts.map((product) => {
                            const wishlisted = isWishlisted(product.id);

                            return (
                                <div className="catalog-card" key={product.id}>

                                    {/* Image */}
                                    <div className="catalog-image">
                                        <img
                                            src={product.image}
                                            alt={product.title}
                                        />

                                        {/* Wishlist */}
                                        <button
                                            type="button"
                                            className={`catalog-heart ${wishlisted ? "selected-heart" : ""
                                                }`}
                                            onClick={() => toggleWishlist(product)}
                                            aria-label={
                                                wishlisted
                                                    ? "Remove from wishlist"
                                                    : "Add to wishlist"
                                            }
                                            aria-pressed={wishlisted}
                                        >
                                            ♥
                                        </button>
                                    </div>

                                    {/* Information */}
                                    <div className="catalog-info">

                                        <h3>{product.title.trim()}</h3>

                                        <p className="catalog-description">
                                            {product.description.trim()}
                                        </p>

                                        {/* Rating, Reviews and Price in One Row */}
                                        <div className="catalog-details-row">

                                            <span className="catalog-rating">
                                                ★ {product.rating}
                                            </span>

                                            <span className="catalog-reviews">
                                                {product.reviews}+ Reviews
                                            </span>

                                            <div className="catalog-price">
                                                <span className="catalog-current-price">
                                                    ₹{product.price}
                                                </span>

                                                <span className="catalog-old-price">
                                                    ₹{product.originalPrice}
                                                </span>
                                            </div>

                                        </div>

                                        {/* Buttons */}
                                        <div className="catalog-actions">

                                            <button
                                                type="button"
                                                className="catalog-view-btn"
                                                onClick={() => handleViewDetails(product)}
                                            >
                                                View Details
                                            </button>

                                            <button
                                                type="button"
                                                className="catalog-cart-btn"
                                                onClick={() => handleAddToCart(product)}
                                            >
                                                Add to Cart
                                            </button>

                                            <button
                                                type="button"
                                                className="catalog-order-btn"
                                                onClick={() => handleOrderNow(product)}
                                            >
                                                Order Now
                                            </button>

                                        </div>

                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="catalog-empty">
                            <h3>No Products Found!</h3>
                            <p>Try another food name or category.</p>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

export default Product;
