CREATE TABLE notas_db (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    descripcion TEXT NOT NULL,
    
    
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

