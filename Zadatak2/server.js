const express = require('express');

const app = express();

const ponude = [
    { id: 1, naziv: 'Laptop', cijena: 1200 },
    { id: 2, naziv: 'Monitor', cijena: 300 },
    { id: 3, naziv: 'Tastatura', cijena: 100 },
    { id: 4, naziv: 'Mis', cijena: 50 }
];

// Prvo definisemo specificnu rutu
app.get('/ponude/izvjestaj', function (req, res) {

    let ukupnaVrijednost = ponude.reduce(
        (suma, p) => suma + p.cijena, 0
    );

    res.json({
        brojPonuda: ponude.length,
        ukupnaVrijednost: ukupnaVrijednost
    });
});

// Nakon toga definisemo dinamicku rutu
app.get('/ponude/:id', function (req, res) {

    let id = Number(req.params.id);

    let ponuda = ponude.find(p => p.id === id);

    if (!ponuda) {
        res.status(404).json({
            poruka: 'Ponuda nije pronadjena.'
        });
        return;
    }

    res.json(ponuda);
});

app.listen(8080, function () {
    console.log('Server pokrenut na portu 8080.');
});