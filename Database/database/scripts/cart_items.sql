CREATE TABLE cart_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cart_id INT NOT NULL,
    menu_item_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (cart_id)
        REFERENCES cart(id) ON DELETE CASCADE,

    FOREIGN KEY (menu_item_id)
        REFERENCES menu_items(id),

    CHECK (quantity > 0),
    UNIQUE (cart_id, menu_item_id)
);
DESCRIBE cart_items;
SELECT * FROM cart_items;

INSERT INTO cart_items
(cart_id, menu_item_id, quantity)
VALUES
(1, 1, 1);

SELECT * FROM cart_items;