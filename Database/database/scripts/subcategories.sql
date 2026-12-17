USE india_eatz;
CREATE TABLE IF NOT EXISTS subcategories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category_id INT NOT NULL,
    subcategory_name VARCHAR(150) NOT NULL,
    image_url VARCHAR(255),
    description TEXT,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (category_id) REFERENCES categories(id)
);
DESCRIBE subcategories;


USE india_eatz;

INSERT INTO subcategories
(category_id, subcategory_name, image_url, description, status)
SELECT
    c.id,
    s.subcategory_name,
    s.image_url,
    s.description,
    'active'
FROM categories c
JOIN (
    SELECT 'South Indian' AS category_title,
           'Idli' AS subcategory_name,
           'idli.jpg' AS image_url,
           'Soft steamed rice cakes' AS description
    UNION ALL
    SELECT 'South Indian', 'Dosa', 'dosa.jpg',
           'Crispy South Indian dosa'
    UNION ALL
    SELECT 'South Indian', 'Uttapam', 'uttapam.jpg',
           'South Indian uttapam'
    UNION ALL
    SELECT 'North Indian', 'Puri Bhaji',
           'puri-bhaji.jpg', 'Puri with bhaji'
    UNION ALL
    SELECT 'North Indian', 'Paneer Butter Masala',
           'paneer.jpg', 'Paneer curry'
    UNION ALL
    SELECT 'Chinese', 'Noodles', 'noodles.jpg',
           'Chinese noodles'
    UNION ALL
    SELECT 'Chinese', 'Manchurian', 'manchurian.jpg',
           'Veg Manchurian'
    UNION ALL
    SELECT 'Fast Food', 'Burger', 'burger.jpg',
           'Veg burger'
    UNION ALL
    SELECT 'Fast Food', 'Pizza', 'pizza.jpg',
           'Veg pizza'
    UNION ALL
    SELECT 'Desserts', 'Gulab Jamun',
           'gulab-jamun.jpg', 'Sweet dessert'
) AS s
ON c.title = s.category_title;

SELECT * FROM subcategories;