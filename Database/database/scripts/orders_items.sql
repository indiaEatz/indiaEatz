USE india_eatz;

CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    menu_item_id INT NOT NULL,
    quantity INT NOT NULL,
    item_price DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (menu_item_id) REFERENCES menu_items(id)
);
DESCRIBE order_items;
SELECT * FROM order_items; 
USE india_eatz;

INSERT INTO order_items
(order_id, menu_item_id, quantity, item_price, subtotal)
VALUES
(1, 1, 1, 40.00, 40.00);

SELECT * FROM order_items;
