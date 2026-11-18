
let brojacObjekat = (function () {
    let brojac = 0;

    return {
        dodaj: function () {
            return brojac += 1;
        },

        resetuj: function () {
            brojac = 0;
        }
    };
})();

console.log(brojacObjekat.dodaj()); // 1
console.log(brojacObjekat.dodaj()); // 2
console.log(brojacObjekat.dodaj()); // 3

brojacObjekat.resetuj();

console.log(brojacObjekat.dodaj()); // 1
console.log(brojacObjekat.dodaj()); // 2
