CREATE DATABASE zalihe;

USE zalihe;

CREATE TABLE artikli (
    id INT AUTO_INCREMENT PRIMARY KEY,
    naziv VARCHAR(100) NOT NULL,
    kolicina INT UNSIGNED NOT NULL
);

INSERT INTO artikli (naziv, kolicina)
VALUES
    ('Monitor', 10),
    ('Tastatura', 15),
    ('Mis', 8),
    ('Laptop', 0);