CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    business_id INT,
    category_id INT,
    name VARCHAR(150),
    description TEXT,
    price DECIMAL(10,2),
    stock INT,
    status TINYINT(1),
    created_at DATETIME,

    CONSTRAINT fk_products_business
    FOREIGN KEY (business_id) REFERENCES businesses(id),

    CONSTRAINT fk_products_category
    FOREIGN KEY (category_id) REFERENCES categories(id)
);
SELECT
    CONSTRAINT_NAME,
    TABLE_NAME,
    COLUMN_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'indiaeatz'
AND TABLE_NAME = 'products'
AND REFERENCED_TABLE_NAME IS NOT NULL;
SELECT
TABLE_NAME,
COLUMN_NAME,
CONSTRAINT_NAME
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE `TABLE_SCHEMA`= 'indiaeatz'
AND `TABLE_NAME`= 'products'
AND `CONSTRAINT_NAME`= 'primary';

SHOW TABLES;
DESCRIBE products;
INSERT INTO products
(business_id, category_id, name, description, price, stock, status, created_at)
VALUES
(1, 1, 'Paneer Butter Masala', 'Delicious Indian paneer curry', 220.00, 50, 1, NOW()),

(1, 2, 'Veg Biryani', 'Spicy vegetable biryani', 150.00, 40, 1, NOW()),

(2, 3, 'Masala Dosa', 'South Indian crispy dosa', 100.00, 30, 1, NOW()),

(2, 4, 'Veg Pizza', 'Cheesy vegetable pizza', 250.00, 25, 1, NOW()),

(3, 5, 'Veg Burger', 'Fresh vegetable burger', 120.00, 35, 1, NOW()),

(3, 1, 'Dal Tadka', 'Traditional Indian dal', 130.00, 45, 1, NOW());
SELECT * FROM products;