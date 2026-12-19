USE india_eatz;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(10),
    role ENUM('admin', 'restaurant_owner', 'customer')
         DEFAULT 'customer',
    status ENUM('active', 'inactive')
         DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
DESCRIBE users;
SELECT DISTINCT role FROM users;
SELECT id, username, email, role, status
FROM users;
INSERT INTO users
(username, email, password, phone, role, status)
VALUES
('satyam', 'satyam@gmail.com', '1234',
'7066441885', 'customer', 'active');
SELECT id, username, email,password, phone, role, status
FROM users;
SHOW CREATE TABLE users;
SHOW INDEX FROM users;

-- FOREIGN KEY VERIFICATION
SELECT
     TABLE_NAME,
     COLUMN_NAME,
     REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
 FROM information_schema.KEY_COLUMN_USAGE
 WHERE TABLE_SCHEMA = DATABASE()
 AND REFERENCED_TABLE_NAME IS NOT NULL;

--PRIMARY KEYS VERIFY 
 SELECT
    TABLE_NAME,
    COLUMN_NAME,
    CONSTRAINT_NAME
FROM information_schema.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = DATABASE()
AND CONSTRAINT_NAME = 'PRIMARY';

    DESCRIBE users;