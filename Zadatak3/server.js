
const http = require('http');
const fs = require('fs');
const url = require('url');

http.createServer(function (req, res) {

    const parsedUrl = url.parse(req.url, true);

    // Provjera putanje
    if (parsedUrl.pathname !== '/provjera') {
        res.writeHead(404);
        return res.end('Putanja nije pronadjena.');
    }

    // Provjera HTTP metode
    if (req.method !== 'POST') {
        res.writeHead(405, { 'Allow': 'POST' });
        return res.end('Dozvoljena je samo POST metoda.');
    }

    // Provjera formata zahtjeva
    const contentType = req.headers['content-type'] || '';

    if (contentType.split(';')[0].trim() !==
        'application/x-www-form-urlencoded') {
        res.writeHead(415);
        return res.end('Nepodrzan format zahtjeva.');
    }

    let tijeloZahtjeva = '';

    req.setEncoding('utf8');

    // Primanje podataka
    req.on('data', function (data) {
        tijeloZahtjeva += data;
    });

    // Obrada nakon primanja svih podataka
    req.on('end', function () {

        const parametri = new url.URLSearchParams(tijeloZahtjeva);

        const sifra = parametri.get('sifra');
        const kolicina = Number(parametri.get('kolicina'));

        // Provjera sifre
        if (!sifra || sifra.trim() === '') {
            res.writeHead(400);
            return res.end('Sifra artikla je obavezna.');
        }

        // Provjera kolicine
        if (!Number.isInteger(kolicina) || kolicina <= 0) {
            res.writeHead(400);
            return res.end('Kolicina mora biti pozitivan cijeli broj.');
        }

        // Citanje CSV datoteke
        fs.readFile(__dirname + '/katalog.csv', 'utf8',
            function (err, data) {

                if (err) {
                    res.writeHead(500);
                    return res.end('Greska pri citanju kataloga.');
                }

                const redovi = data.trim().split(/\r?\n/);
                redovi.shift();

                let artikal = null;

                // Pretrazivanje kataloga
                for (let i = 0; i < redovi.length; i++) {

                    const kolone = redovi[i].split(',');

                    if (kolone[0] === sifra) {
                        artikal = {
                            sifra: kolone[0],
                            naziv: kolone[1],
                            dostupno: Number(kolone[2])
                        };

                        break;
                    }
                }

                // Artikal nije pronadjen
                if (artikal === null) {
                    res.writeHead(404);
                    return res.end('Artikal nije pronadjen.');
                }

                // Provjera dostupnosti
                const moguceIzdavanje = kolicina <= artikal.dostupno;

                // Kreiranje XML odgovora
                const xml = `<provjera>
    <sifra>${artikal.sifra}</sifra>
    <trazenaKolicina>${kolicina}</trazenaKolicina>
    <dostupnaKolicina>${artikal.dostupno}</dostupnaKolicina>
    <moguceIzdavanje>${moguceIzdavanje}</moguceIzdavanje>
</provjera>`;

                // Slanje odgovora
                res.writeHead(moguceIzdavanje ? 200 : 409, {
                    'Content-Type': 'application/xml; charset=utf-8'
                });

                res.end(xml);
            });
    });

}).listen(8080);

console.log('Server pokrenut na http://localhost:8080');
