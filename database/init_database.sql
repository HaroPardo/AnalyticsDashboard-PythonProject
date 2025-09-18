CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'user'
);

-- Tabla de datos de ventas
CREATE TABLE IF NOT EXISTS sales_data (
    id SERIAL PRIMARY KEY,
    product VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    quantity INTEGER NOT NULL,
    date TIMESTAMP NOT NULL,
    region VARCHAR(50)
);

-- Índices para optimizar consultas
CREATE INDEX IF NOT EXISTS idx_sales_date ON sales_data(date);
CREATE INDEX IF NOT EXISTS idx_sales_category ON sales_data(category);
CREATE INDEX IF NOT EXISTS idx_sales_region ON sales_data(region);

-- Inserción de datos de ejemplo
INSERT INTO users (username, hashed_password, role) VALUES 
('admin', '$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'admin'),
('user1', '$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'user')
ON CONFLICT (username) DO NOTHING;

INSERT INTO sales_data (product, category, amount, quantity, date, region) VALUES
('Laptop XYZ', 'Electrónicos', 1200.00, 1, '2023-01-15', 'Norte'),
('Smartphone ABC', 'Electrónicos', 800.00, 2, '2023-01-16', 'Sur'),
('Libro de Programación', 'Libros', 45.00, 1, '2023-01-17', 'Este'),
('Silla Oficina', 'Muebles', 250.00, 1, '2023-01-18', 'Oeste'),
('Tablet DEF', 'Electrónicos', 450.00, 3, '2023-02-10', 'Norte')
ON CONFLICT DO NOTHING;