const express = require('express');
const mysql = require('mysql');
const path = require('path');

const app = express();

const con = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'evidencija'
});

con.connect((err) => {
    if (err) throw err;

    console.log("Uspjesno povezivanje sa bazom!");
});

// HTML stranica
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// GET - pregled svih prijava
app.get('/prijave', (req, res) => {

    con.query(
        //'SELECT * FROM prijave',
        'SELECT id, naziv FROM prijave',
        (err, rows) => {

            if (err) {
                return res.status(500).json({
                    poruka: "Greska baze podataka."
                });
            }

            res.json(rows);
        }
    );
});

// GET - pregled pojedinacne prijave
app.get('/prijave/:id', (req, res) => {

    let id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            poruka: "Neispravan ID."
        });
    }

    con.query(
        //'SELECT * FROM prijave WHERE id = ?',
        'SELECT id, naziv FROM prijave WHERE id = ?',
        [id],
        (err, rows) => {

            if (err) {
                return res.status(500).json({
                    poruka: "Greska baze podataka."
                });
            }

            if (rows.length === 0) {
                return res.status(404).json({
                    poruka: "Prijava ne postoji."
                });
            }

            res.json(rows[0]);
        }
    );
});

app.listen(3000, () => {
    console.log("Server pokrenut na portu 3000.");
});

//node Zadatak4/app.js