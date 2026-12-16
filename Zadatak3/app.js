
const express = require("express");
const session = require("express-session");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

app.use(bodyParser.json());

app.use(session({
    secret: "neka tajna sifra",
    resave: true,
    saveUninitialized: true
}));

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

const kategorije = ["Sport", "Edukacija", "Kultura", "Ostalo"];

app.get("/", function(req, res) {
    res.render("index", { kategorije: kategorije });
});

app.get("/nacrt", function(req, res) {
    if (req.session.nacrt) {
        res.json({
            nacrt: req.session.nacrt
        });
    } else {
        res.json({
            nacrt: null,
            poruka: "Nema sacuvanog nacrta."
        });
    }
});

app.post("/nacrt", function(req, res) {
    const { naslov, opis, kategorija } = req.body || {};

    if (!kategorije.includes(kategorija)) {
        return res.status(400).json({
            poruka: "Neispravna kategorija."
        });
    }

    if (typeof naslov !== "string" || typeof opis !== "string") {
        return res.status(400).json({
            poruka: "Neispravni podaci."
        });
    }

    req.session.nacrt = {
        naslov: naslov,
        opis: opis,
        kategorija: kategorija
    };

    res.json({
        poruka: "Nacrt je uspjesno sacuvan."
    });
});

app.delete("/nacrt", function(req, res) {
    delete req.session.nacrt;

    res.json({
        poruka: "Nacrt je uspjesno obrisan."
    });
});

app.listen(3001, function() {
    console.log("Server pokrenut na http://localhost:3001");
});
