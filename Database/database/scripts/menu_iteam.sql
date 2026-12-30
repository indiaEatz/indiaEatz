USE india_eatz;

CREATE TABLE IF NOT EXISTS menu_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    restaurant_id INT NOT NULL,
    category_id INT NOT NULL,
    subcategory_id INT,
    item_name VARCHAR(150) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    original_price DECIMAL(10,2),
    image_url VARCHAR(255),
    availability ENUM('available', 'unavailable') DEFAULT 'available',
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id),
    FOREIGN KEY (category_id) REFERENCES categories(id),
    FOREIGN KEY (subcategory_id) REFERENCES subcategories(id)
);
DESCRIBE menu_items;

SELECT id, restaurant_name, status
FROM restaurants;

SELECT id, title
FROM categories;

SELECT id, category_id, subcategory_name
FROM subcategories;
SELECT * FROM menu_items;

INSERT INTO menu_items
(restaurant_id, category_id, subcategory_id,
 item_name, description, price, original_price,
 availability, status)
VALUES
(1, 1, 1, 'Idli',
 'Soft steamed idli', 40.00, 50.00, 'available', 'active'),

(1, 1, 2, 'Masala Dosa',
 'Crispy dosa with potato masala', 80.00, 100.00, 'available', 'active'),

(1, 1, 3, 'Uttapam',
 'South Indian vegetable uttapam', 70.00, 90.00, 'available', 'active'),

(1, 2, 4, 'Puri Bhaji',
 'Puri served with potato bhaji', 60.00, 75.00, 'available', 'active'),

(1, 2, 5, 'Paneer Butter Masala',
 'Paneer cooked in creamy tomato gravy', 180.00, 220.00, 'available', 'active'),

(1, 3, 6, 'Veg Noodles',
 'Chinese style vegetable noodles', 100.00, 120.00, 'available', 'active'),

(1, 3, 7, 'Veg Manchurian',
 'Vegetable balls in Manchurian sauce', 120.00, 150.00, 'available', 'active'),

(1, 4, 8, 'Veg Burger',
 'Burger with vegetable patty', 80.00, 100.00, 'available', 'active'),

(1, 4, 9, 'Veg Pizza',
 'Pizza topped with vegetables', 150.00, 180.00, 'available', 'active'),

(1, 5, 10, 'Gulab Jamun',
 'Traditional Indian sweet', 50.00, 60.00, 'available', 'active');
 SELECT * FROM menu_items;
 