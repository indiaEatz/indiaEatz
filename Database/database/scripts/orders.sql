USE india_eatz;

CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    restaurant_id INT NOT NULL,
    address_id INT NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    delivery_charge DECIMAL(10,2) DEFAULT 0.00,
    payment_method ENUM('cash', 'online') DEFAULT 'cash',
    payment_status ENUM('pending', 'paid', 'failed') DEFAULT 'pending',
    order_status ENUM(
        'pending',
        'confirmed',
        'preparing',
        'out_for_delivery',
        'delivered',
        'cancelled'
    ) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (customer_id) REFERENCES users(id),
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id),
    FOREIGN KEY (address_id) REFERENCES customer_addresses(id)
);
DESCRIBE orders;
SELECT * FROM orders

SELECT id, username FROM users;

SELECT id, full_name, user_id FROM customer_addresses;

SELECT id, restaurant_name, status FROM restaurants;
SHOW COLUMNS FROM restaurants LIKE 'status';


UPDATE restaurants
SET status = 'approved'
WHERE id = 1;

SELECT id, restaurant_name, status
FROM restaurants
WHERE id = 1;

INSERT INTO orders
(customer_id, restaurant_id, address_id,
 total_amount, delivery_charge,
 payment_method, payment_status, order_status)
VALUES
(1, 1, 1, 50.00, 10.00,
 'cash', 'pending', 'pending');
 SELECT * FROM orders;