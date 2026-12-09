const express = require('express');

const app = express();

// Omogucavanje obrade oba formata
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PRAG = 60;

// POST ruta za procjenu aktivnosti
app.post('/procjena', function (req, res) {

    let tijelo = req.body || {};

    let naziv = tijelo.naziv;
    let trajanje = Number(tijelo.trajanje);

    // Provjera naziva aktivnosti
    if (typeof naziv !== 'string' || naziv.trim() === '') {
        res.status(400).json({
            poruka: 'Naziv aktivnosti je obavezan.'
        });
        return;
    }

    // Provjera trajanja aktivnosti
    if (
        (typeof tijelo.trajanje !== 'number' &&
         typeof tijelo.trajanje !== 'string') ||
        !Number.isFinite(trajanje) ||
        trajanje <= 0
    ) {
        res.status(400).json({
            poruka: 'Trajanje mora biti pozitivan i konacan broj.'
        });
        return;
    }

    let oznaka;

    // Klasifikacija aktivnosti
    if (trajanje < PRAG) {
        oznaka = 'kratka';
    } else {
        oznaka = 'duga';
    }

    // Vracanje JSON odgovora
    res.json({
        naziv: naziv.trim(),
        oznaka: oznaka
    });
});

app.listen(8080, function () {
    console.log('Server pokrenut na portu 8080.');
});