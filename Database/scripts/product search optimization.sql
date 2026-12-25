USE indiaeatz;
SHOW TABLES;
DESCRIBE products;
SELECT * FROM products;
SELECT COUNT(*) FROM products;
SHOW INDEX FROM products;
USE indiaeatz;
CREATE INDEX idx_product_name
ON products(name);
SHOW INDEX FROM products;
SELECT *
FROM products
WHERE name LIKE 'P%';
SELECT *
FROM products
WHERE name LIKE '%Pizza';
SELECT *
FROM products
WHERE name LIKE '%Burger';
SELECT *
FROM products
WHERE category_id = 1;
EXPLAIN
SELECT *
FROM products
WHERE name LIKE 'P%';
EXPLAIN 
SELECT *
FROM products
WHERE name LIKE '%Pizza';
EXPLAIN
SELECT *
FROM products
WHERE category_id = 1;
EXPLAIN ANALYZE
SELECT *
FROM products
WHERE name LIKE 'P%';
DESCRIBE products;