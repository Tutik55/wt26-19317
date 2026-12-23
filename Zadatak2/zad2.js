let tekst = "Biljeske [ABC-1234] i [XYZ-5678] su sacuvane.";

let re = /\[([A-Z]{3})-(\d{2})(\d{2})\]/g;
// bez g bi zamjenili samo prvu pronadjenu oznaku ne sve
console.log("Originalni tekst:");
console.log(tekst);

console.log("Pronadjene oznake:");
console.log(tekst.match(re));

let potpuno = tekst.replace(re, "[$1-****]");

let djelimicno = tekst.replace(re, "[$1-**$3]");

console.log("Potpuno maskiranje:");
console.log(potpuno);

console.log("Djelimicno maskiranje:");
console.log(djelimicno);

//node Zadatak2/zad2.js