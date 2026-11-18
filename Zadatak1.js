function dodajDva(broj){ // ova funkcija poziva broj i uvecava ga za 2 
    return broj+2;
}

function jednom(callback) { // prima drugu funkciju kao argument i vraca novu funkciju
    let pozvana = false; // imamo 2 varijable pozvana oznacava da callback nije izvrsen
    let rezultat; // cuva rezultat 

    return function(broj) {
        if (!pozvana) {
            rezultat = callback(broj);
            pozvana = true;
        }

        return rezultat;
    };
}

console.log(dodajDva(1));  // 3
console.log(dodajDva(2));  // 4
console.log(dodajDva(10)); // 12

const jednomFunkcija = jednom(dodajDva);

console.log(jednomFunkcija(4));    // 6
console.log(jednomFunkcija(10));   // 6
console.log(jednomFunkcija(9001)); // 6
