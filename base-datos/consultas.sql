CREATE TABLE IF NOT EXISTS productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO productos (nombre, categoria, precio, stock)
SELECT p.nombre, p.categoria, p.precio, p.stock
FROM (
    SELECT 'Rayo de Zeus' AS nombre,
           'Poderes divinos' AS categoria,
           650.00 AS precio, 10 AS stock
    UNION ALL
    SELECT 'Casco de Hades', 'Reliquias', 15.00, 25
    UNION ALL
    SELECT 'Escudo de Atenea', 'Reliquias', 35.00, 20
    UNION ALL
    SELECT 'Tridente de Poseidon', 'Poderes divinos', 180.00, 8
    UNION ALL
    SELECT 'Lira de Apolo', 'Objetos legendarios', 85.00, 12
    UNION ALL
    SELECT 'Hilo de Ariadna', 'Objetos legendarios', 12.00, 30
) AS p
WHERE NOT EXISTS (
    SELECT 1 FROM productos
    WHERE productos.nombre = p.nombre
);
