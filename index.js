import { afasArakFor,afasArakWhile, fizesseKEAfat,termekekKiiras } from "./fuggvenyek.js";
let uzenetElem = document.getElementById("uzenet");


const afa = 0.17;

//afa = 10;

console.log(afa);
let ar1 = 1200;
let afasAr = ar1 + ar1 * afa;
console.log(afasAr);
let a = 2;
let b = "3";
let osszeg = a + b;
console.log(osszeg);
let osszegSzam = Number(b) + a;
console.log(osszegSzam);

let hanyados = a / b;
console.log(hanyados);

let arLista = [123, 234, 345, 567];

let afasArak = [];

fizesseKEAfat(ar1,afasAr);
afasArakFor(afa, arLista);
afasArakWhile(afa, arLista, afasArak);
console.log(afasArak);

let termekek = ["termek1", "termek2", "termek3"];
termekekKiiras(termekek,uzenetElem);


