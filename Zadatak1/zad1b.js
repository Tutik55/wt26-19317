let re = /^\d{2}-\d{2}-\d{4}$/;

console.log(re.test("22-12-2026")); 
console.log(re.test("01-05-2025")); 
console.log(re.test("1-5-2025"));   
console.log(re.test("22/12/2026"));

//node Zadatak1/zad1b.js