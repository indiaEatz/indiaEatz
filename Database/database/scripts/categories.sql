USE india_eatz;

CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    image VARCHAR(255),
    description TEXT,
    status ENUM('active', 'inactive')
        DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
DESCRIBE categories;
USE india_eatz;

ALTER TABLE categories
ADD COLUMN price DECIMAL(10,2) DEFAULT 0.00,
ADD COLUMN originalPrice DECIMAL(10,2) DEFAULT 0.00,
ADD COLUMN brand VARCHAR(100),
ADD COLUMN rating DECIMAL(2,1) DEFAULT 0.0,
ADD COLUMN reviews INT DEFAULT 0;

DESCRIBE categories;

INSERT INTO categories
(title, image, description, price, originalPrice, brand, rating, reviews)
VALUES
('South Indian', 'south-indian.jpg', 'Traditional South Indian food', 120, 150, 'India Eatz', 4.5, 120),
('North Indian', 'north-indian.jpg', 'Traditional North Indian food', 180, 220, 'India Eatz', 4.4, 95),
('Chinese', 'chinese.jpg', 'Chinese food and noodles', 150, 180, 'India Eatz', 4.2, 80),
('Fast Food', 'fast-food.jpg', 'Burger, pizza and snacks', 100, 130, 'India Eatz', 4.3, 110),
('Desserts', 'desserts.jpg', 'Sweet dishes and desserts', 80, 100, 'India Eatz', 4.6, 75);
SELECT * FROM categories;