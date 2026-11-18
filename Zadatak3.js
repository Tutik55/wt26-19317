function napraviResurs(pocetnaKolicina) {
    if (!Number.isFinite(pocetnaKolicina) || pocetnaKolicina < 0) {
        throw new Error("Početna količina mora biti nenegativan broj.");
    }

    let stanje = pocetnaKolicina;

    return {
        potrosi: function(kolicina) {
            if (!Number.isFinite(kolicina) || kolicina < 0 || kolicina > stanje) {
                return false;
            }

            stanje -= kolicina;
            return true;
        },

        preostalo: function() {
            return stanje;
        }
    };
}

// Kreiranje dvije nezavisne instance
let resurs1 = napraviResurs(100);
let resurs2 = napraviResurs(50);

// Početno stanje
console.log(resurs1.preostalo()); 
console.log(resurs2.preostalo()); 

// Uspješna potrošnja
console.log(resurs1.potrosi(30)); 
console.log(resurs1.preostalo()); 

// Neuspješna potrošnja
console.log(resurs1.potrosi(90)); 
console.log(resurs1.potrosi(-5)); 
console.log(resurs1.preostalo()); 
console.log(resurs2.potrosi(20)); 
console.log(resurs2.preostalo()); 
console.log(resurs1.preostalo()); 
console.log(resurs2.preostalo()); 
