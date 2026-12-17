USE india_eatz;

CREATE TABLE IF NOT EXISTS restaurants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    restaurant_name VARCHAR(150) NOT NULL,
    owner_name VARCHAR(100),
    email VARCHAR(150),
    phone VARCHAR(10),
    address TEXT,
    city VARCHAR(100),
    pincode VARCHAR(10),
    image VARCHAR(255),
    description TEXT,
    status ENUM(
        'pending',
        'approved',
        'rejected',
        'inactive'
    ) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES users(id)
);
DESCRIBE restaurants;
USE india_eatz;

SELECT id, username, email, role, status
FROM users;


INSERT INTO restaurants
(
    user_id,
    restaurant_name,
    owner_name,
    email,
    phone,
    address,
    city,
    pincode,
    image,
    description,
    status
)
VALUES
(
    1,
    'India Eatz Restaurant',
    'Sudesh',
    'restaurant@example.com',
    '9999999999',
    'Main Road',
    'Degloor',
    '431717',
    'india-eatz.jpg',
    'Indian food and traditional dishes restaurant.',
    'pending'
);
SELECT * FROM restaurants;