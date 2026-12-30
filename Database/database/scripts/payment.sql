CREATE TABLE payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    payment_method ENUM(
        'cash',
        'upi',
        'card',
        'net_banking',
        'wallet'
    ) NOT NULL,
    transaction_id VARCHAR(150) UNIQUE,
    amount DECIMAL(10,2) NOT NULL,
    payment_status ENUM(
        'pending',
        'success',
        'failed',
        'refunded'
    ) DEFAULT 'pending',
    paid_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (order_id)
        REFERENCES orders(id),

    CHECK (amount >= 0)
);
DESCRIBE payments;
SELECT * FROM payments;

INSERT INTO payments
(order_id, payment_method, transaction_id, amount, payment_status)
VALUES
(1, 'cash', NULL, 50.00, 'pending');
SELECT * FROM payments;