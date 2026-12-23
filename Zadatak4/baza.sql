CREATE DATABASE evidencija;

USE evidencija;

CREATE TABLE prijave (
    id INT AUTO_INCREMENT PRIMARY KEY,
    naziv VARCHAR(100) NOT NULL,
    kontakt VARCHAR(100) NOT NULL,
    internaNapomena VARCHAR(255)
);

INSERT INTO prijave (naziv, kontakt, internaNapomena)
VALUES
    ('Prijava A', 'osoba1@example.com', 'Potrebna dodatna provjera'),
    ('Prijava B', 'osoba2@example.com', 'Prijava odobrena'),
    ('Prijava C', 'osoba3@example.com', 'Nedostaje dokumentacija'),
    ('Prijava D', 'osoba4@example.com', 'Ceka obradu');