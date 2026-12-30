CREATE TABLE reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    restaurant_id INT NOT NULL,
    rating TINYINT NOT NULL,
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id)
        REFERENCES users(id),

    FOREIGN KEY (restaurant_id)
        REFERENCES restaurants(id),

    CHECK (rating BETWEEN 1 AND 5),

    UNIQUE (user_id, restaurant_id)
);
DESCRIBE reviews;
SELECT * FROM reviews;

INSERT INTO reviews
(user_id, restaurant_id, rating, comment)
VALUES
(1, 1, 5, 'Good food and nice service.');
SELECT * FROM reviews;

