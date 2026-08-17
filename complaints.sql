CREATE TABLE complaints (
    id INT PRIMARY KEY AUTO_INCREMENT,
    residentName VARCHAR(100),
    roomNumber VARCHAR(20),
    contact VARCHAR(15),
    category VARCHAR(50),
    description TEXT,
    date DATE,
    priority VARCHAR(20),
    status VARCHAR(20)
);

INSERT INTO complaints
(residentName, roomNumber, contact, category, description, date, priority, status)
VALUES
('ABC', '303', '1234567891', 'Plumbing', 'Water leakage', '2026-08-15', 'High', 'Pending'),
('XYZ', '205', '9876543210', 'Electricity', 'Fan is not working', '2026-08-15', 'Medium', 'Pending'),
('PQR', '401', '9123456780', 'Internet', 'Wi-Fi not working', '2026-08-15', 'Low', 'Pending');

UPDATE complaints
SET status = 'In Progress'
WHERE roomNumber = '303';

DELETE FROM complaints
WHERE roomNumber = '303';