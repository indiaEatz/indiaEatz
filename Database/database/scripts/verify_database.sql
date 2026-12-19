#Existing Tables verify
USE india_eatz;
SHOW TABLES;
DESCRIBE users;
DESCRIBE menu_items;

#Admin Role verify
DESCRIBE users;
SELECT id, username, email, role, status
FROM users
WHERE role = 'admin';

SELECT * FROM users;
UPDATE users
SET role = 'admin'
WHERE email = 'Sudesh@gmail.com';
SELECT id, username, email, role
FROM users
WHERE email = 'Sudesh@gmail.com';

#product status
SHOW CREATE TABLE menu_items;
ALTER TABLE menu_items
MODIFY COLUMN status
ENUM('active', 'inactive')
NOT NULL DEFAULT 'inactive';

#seller id foreign key verify
SELECT
    CONSTRAINT_NAME,
    COLUMN_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM information_schema.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'india_eatz'
AND TABLE_NAME = 'menu_items'
AND REFERENCED_TABLE_NAME IS NOT NULL;

#Product INSERT testing
SELECT id FROM restaurants;
SELECT id FROM categories;`
INSERT INTO menu_items (
    restaurant_id,
    category_id,
    item_name,
    description,
    price,
    original_price,
    availability,
    status
)
VALUES (
    1,
    1,
    'Masala Dosa',
    'South Indian crispy dosa with potato masala',
    80.00,
    100.00,
    'available',
    'pending'
);
