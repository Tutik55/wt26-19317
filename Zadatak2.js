
function napraviProfil() {
    let profil = { naziv: "Početni", godine: 20 };

    return {
        pregled: function() {
            return {
                naziv: profil.naziv,
                godine: profil.godine
            };
        },

        postaviNaziv: function(n) {
            profil.naziv = n;
        }
    };
}
let korisnik = napraviProfil();
console.log(korisnik.pregled());
let podaci = korisnik.pregled();
podaci.naziv = "Promijenjen";
console.log(korisnik.pregled());
korisnik.postaviNaziv("Emir");
console.log(korisnik.pregled());

