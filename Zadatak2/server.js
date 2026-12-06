
const http = require('http');
const fs = require('fs');
const url = require('url');

http.createServer(function (req, res) {

    // Parsiranje URL-a
    const parsedUrl = url.parse(req.url, true);

    // Provjera putanje
    if (parsedUrl.pathname !== '/sazetak') {
        res.writeHead(404);
        return res.end('Putanja nije pronadjena.');
    }

    // Provjera HTTP metode
    if (req.method !== 'GET') {
        res.writeHead(405, { 'Allow': 'GET' });
        return res.end('Dozvoljena je samo GET metoda.');
    }

    // Odredjivanje formata
    const format = parsedUrl.query.format ?? 'json';

    // Provjera podrzanog formata
    if (format !== 'json' && format !== 'xml') {
        res.writeHead(400, {
            'Content-Type': 'text/plain; charset=utf-8'
        });
        return res.end('Nepodrzan format. Koristite json ili xml.');
    }

    // Citanje CSV datoteke
    fs.readFile(__dirname + '/podaci.csv', 'utf8', function (err, data) {

        if (err) {
            res.writeHead(500);
            return res.end('Greska pri citanju datoteke.');
        }

        // Razdvajanje redova i uklanjanje zaglavlja
        const redovi = data.trim().split(/\r?\n/);
        redovi.shift();

        let ukupnoSati = 0;
        let ukupnoZadataka = 0;

        // Obrada podataka
        for (let i = 0; i < redovi.length; i++) {
            const kolone = redovi[i].split(',');

            ukupnoSati += Number(kolone[0]);
            ukupnoZadataka += Number(kolone[1]);
        }

        // Kreiranje sazetka
        const sazetak = {
            brojZapisa: redovi.length,
            ukupnoSati: ukupnoSati,
            ukupnoZadataka: ukupnoZadataka
        };

        // JSON odgovor
        if (format === 'json') {
            res.writeHead(200, {
                'Content-Type': 'application/json'
            });

            res.end(JSON.stringify(sazetak, null, 2));
        }

        // XML odgovor
        else {
            res.writeHead(200, {
                'Content-Type': 'application/xml'
            });

            const xml = `<sazetak>
    <brojZapisa>${sazetak.brojZapisa}</brojZapisa>
    <ukupnoSati>${sazetak.ukupnoSati}</ukupnoSati>
    <ukupnoZadataka>${sazetak.ukupnoZadataka}</ukupnoZadataka>
</sazetak>`;

            res.end(xml);
        }
    });

}).listen(8080);

console.log('Server pokrenut na http://localhost:8080');
