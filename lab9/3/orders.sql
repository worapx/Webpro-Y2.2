CREATE TABLE orders (
    ID INTEGER PRIMARY KEY AUTOINCREMENT,
    Customer VARCHAR(100) NOT NULL,
    Product VARCHAR(100) NOT NULL,
    Address VARCHAR(100) NOT NULL,
    Phone VARCHAR(100) NOT NULL,
    Status VARCHAR(100) DEFAULT 'รอดำเนินการ' NOT NULL
);

INSERT INTO orders (Customer, Product, Address, Phone, Status) VALUES ('กนกวรรณ', 'รองเท้ากีฬา', 'above the rock under the sea', '0812345678', 'รอดำเนินการ');
INSERT INTO orders (Customer, Product, Address, Phone, Status) VALUES ('วิภาดา', 'กระเป๋าเดินทาง', '123 ถนนสุขสันต์ แขวงสุขใจ เขตสุขสบาย กรุงเทพฯ 10110', '0123456789', 'รอดำเนินการ');