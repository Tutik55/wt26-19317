let re = /^\d+_.{2,}$/;
// ^ gledamo od pocetka stringa,i ovo 2, najmajnje 2 znaka moramo imati a . obavezna  _
console.log(re.test("123_ab"));  
console.log(re.test("45_abc"));   
console.log(re.test("123_a"));   
console.log(re.test("abc_12"));   

//node Zadatak1/zad1a.js