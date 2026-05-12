INSERT INTO users (full_name, email, phone, password_hash, role) VALUES
('System Admin','admin@azbaa.cafe','+923189051565','$2a$12$pkE7JRv9f6n4B5W6f2n8QeJHPvqnVgXkvfZgHKG6fddGJjXhjY8KG','admin'),
('Main Cashier','cashier@azbaa.cafe','+923001112233','$2a$12$pkE7JRv9f6n4B5W6f2n8QeJHPvqnVgXkvfZgHKG6fddGJjXhjY8KG','cashier');

INSERT INTO categories (name) VALUES ('Burgers'),('Pizza'),('Sandwiches'),('Beverages');
INSERT INTO menu_items (category_id,name,description,price,image_url) VALUES
(1,'Classic Beef Burger','Juicy grilled patty with cheese',8.99,'https://placehold.co/400x300'),
(4,'Iced Americano','Premium coffee with ice',3.99,'https://placehold.co/400x300');
