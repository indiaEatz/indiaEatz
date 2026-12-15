
import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/cart-context";
import "./cards.css";
import veg1 from "../../assets/images/veg1.png";
import veg2 from "../../assets/images/veg2.png";
import veg3 from "../../assets/images/veg3.png";
import veg4 from "../../assets/images/veg4.png";

const cardData = [
  {
    id: 1,
    title: "Royal Indian Thali ",
    description: " A delicious combo of traditional curries, dal, rice, and roti.",
    image: veg1,
    price: 450,
    originalPrice: 550,
    brand: "IndiaEatz Collection",
    rating: 4.3,
    reviews: 631,
  },
  {
    id: 2,
    title: "Flavorful Veg Fried Rice ",
    description: "Aromatic rice tossed with fresh vegetables and spices.",
    image: veg2,
    price: 180,
    originalPrice: 220,
    brand: "IndiaEatz Collection",
    rating: 4.4,
    reviews: 420,
  },
  {
    id: 3,
    title: " Creamy Paneer Delight ",
    description: "Soft paneer cubes cooked in a rich, creamy, and flavorful Indian gravy.",
    image: veg3,
    price: 250,
    originalPrice: 300,
    brand: "IndiaEatz Collection",
    rating: 4.5,
    reviews: 520,
  },
  {
    id: 4,
    title: "Classic Chole Bhature",
    description: "Spicy Punjabi-style chickpea curry served with hot, fluffy, golden bhature.",
    image: veg4,
    price: 350,
    originalPrice: 420,
    brand: "IndiaEatz Collection",
    rating: 4.6,
    reviews: 710,
  },
];

function Cards() {
  const navigate = useNavigate();

  const {
    toggleWishlist,
    isWishlisted,
  } = useCart();

  return (
    <section className="cards-section">
      <h2 className="cards-heading">VEG Special</h2>

      <p className="cards-subtitle">
        Discover something delicious for every craving.
      </p>

      <div className="cards-container">
        {cardData.map((card) => (
          <div className="food-card" key={card.id}>

            <div className="card-image-container">
              <img
                src={card.image}
                alt={card.title}
                className="card-image"
              />

              <button
                type="button"
                className={`wishlist-btn ${isWishlisted(card.id) ? "active" : ""
                  }`}
                onClick={() => toggleWishlist(card)}
                aria-label={
                  isWishlisted(card.id)
                    ? "Remove from wishlist"
                    : "Add to wishlist"
                }
              >
                ♥
              </button>
            </div>

            <div className="card-content">
              <h3>{card.title}</h3>

              <p>{card.description}</p>

              <div className="card-rating">
                <span className="rating-badge">
                  ★ {card.rating}
                </span>

                <span className="review-count">
                  {card.reviews}+ Reviews
                </span>
              </div>
              <div className="card-price">
                <span className="current-price">
                  ₹{card.price}
                </span>

                <span className="original-price">
                  ₹{card.originalPrice}
                </span>
              </div>
           </div>

          </div>
        ))}
      </div>

      <div className="cards-footer">
        <button
          className="view-all-btn"
          onClick={() => navigate("/menu")}
        >
          Explore More →
        </button>
      </div>


    </section >
  );
}

export default Cards;
