USE india_eatz;

CREATE TABLE IF NOT EXISTS customer_addresses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    address_line TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100),
    pincode VARCHAR(10) NOT NULL,
    landmark VARCHAR(150),
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES users(id)
);
DESCRIBE customer_addresses;
SELECT * FROM customer_addresses

INSERT INTO customer_addresses
(user_id, full_name, phone, address_line, city, state, pincode, landmark, is_default)
VALUES
(1, 'Sudesh',
(SELECT phone FROM users WHERE id = 1),
'House No. 10, Demo Street',
'Degloor', 'Maharashtra', '000000',
'Near Demo Market', 1);
SELECT * FROM customer_addresses;
