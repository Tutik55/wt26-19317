const express = require('express');
const mysql = require('mysql');

const app = express();

app.use(express.json());

const con = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'zalihe'
});

con.connect((err) => {
    if (err) throw err;

    console.log("Uspjesno povezivanje sa bazom!");
});

// GET - pregled artikla
app.get('/artikli/:id', (req, res) => {

    let id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            poruka: "Neispravan ID."
        });
    }

    con.query(
        'SELECT * FROM artikli WHERE id = ?',
        [id],
        (err, rows) => {

            if (err) {
                return res.status(500).json({
                    poruka: "Greska baze podataka."
                });
            }

            if (rows.length === 0) {
                return res.status(404).json({
                    poruka: "Artikal ne postoji."
                });
            }

            res.json(rows[0]);
        }
    );
});

// POST - izdavanje artikla
app.post('/izdaj', (req, res) => {

    let { id, kolicina } = req.body || {};

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            poruka: "Neispravan ID."
        });
    }

    if (!Number.isInteger(kolicina) || kolicina <= 0) {
        return res.status(400).json({
            poruka: "Kolicina mora biti pozitivan cijeli broj."
        });
    }

    con.query(
        'SELECT * FROM artikli WHERE id = ?',
        [id],
        (err, rows) => {

            if (err) {
                return res.status(500).json({
                    poruka: "Greska baze podataka."
                });
            }

            if (rows.length === 0) {
                return res.status(404).json({
                    poruka: "Artikal ne postoji."
                });
            }

            if (rows[0].kolicina < kolicina) {
                return res.status(409).json({
                    poruka: "Nedovoljno artikala na zalihama."
                });
            }

            con.query(
                'UPDATE artikli SET kolicina = kolicina - ? WHERE id = ? AND kolicina >= ?',
                [kolicina, id, kolicina],
                (err, result) => {

                    if (err) {
                        return res.status(500).json({
                            poruka: "Greska pri azuriranju."
                        });
                    }

                    if (result.affectedRows === 0) {
                        return res.status(409).json({
                            poruka: "Nedovoljno artikala na zalihama."
                        });
                    }

                    res.status(200).json({
                        poruka: "Artikal uspjesno izdat."
                    });
                }
            );
        }
    );
});

app.listen(3000, () => {
    console.log("Server pokrenut na portu 3000.");
});

//node Zadatak3/app.js

//GET ruta http://localhost:3000/artikli/1

//