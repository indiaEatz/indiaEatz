CREATE TABLE IF NOT EXISTS businesses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    owner_id INT NOT NULL,
    name VARCHAR(150),
    description TEXT,
    logo VARCHAR(255),
    status TINYINT(1),
    created_at DATETIME,
    address VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(100),

    CONSTRAINT fk_business_owner
    FOREIGN KEY (owner_id)
    REFERENCES users(id)
    ON DELETE CASCADE
);
SELECT
    CONSTRAINT_NAME,
    TABLE_NAME,
    COLUMN_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'indiaeatz'
AND TABLE_NAME = 'businesses'
AND REFERENCED_TABLE_NAME IS NOT NULL;
SELECT
TABLE_NAME,
COLUMN_NAME,
CONSTRAINT_NAME
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE `TABLE_SCHEMA`= 'indiaeatz'
AND `TABLE_NAME`= 'businesses'
AND `CONSTRAINT_NAME`= 'primary';
  
SHOW TABLES;
DESCRIBE businesses;

 INSERT INTO businesses
(owner_id, name, description, logo, status, created_at, address, city, state)
VALUES
(1, 'Spicy Kitchen', 'Indian food restaurant', 'spicy.png', 1, NOW(), 'Main Road', 'Nanded', 'Maharashtra'),

(2, 'Food Palace', 'Fast food and snacks', 'food.png', 1, NOW(), 'Market Road', 'Pune', 'Maharashtra'),

(3, 'Tasty Corner', 'Pizza and burger restaurant', 'tasty.png', 1, NOW(), 'Station Road', 'Mumbai', 'Maharashtra');

SELECT * FROM businesses;
