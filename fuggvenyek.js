export function fizesseKEAfat(ar1, afasAr) {
  let fizetekAfat = false;
  if (!fizetekAfat) {
    console.log(afasAr);
  } else {
    console.log(ar1);
  }

  if (2 === "2") {
    console.log("igaz");
  } else {
    console.log("hamis");
  }
}

export function afasArakFor(afa, arLista) {
  for (let i = 0; i < arLista.length; i++) {
    console.log(arLista[i] + arLista[i] * afa);
  }
}
export function afasArakWhile(afa, arLista, afasArak) {
  let index = 0;
  while (index < arLista.length) {
    afasArak.push(arLista[index] + arLista[index] * afa);
    index++;
  }
}

export function termekekKiiras(termekek, uzenetElem) {
    let szoveg = "";
    for (let index = 0; index < termekek.length-1; index++) {
        szoveg += termekek[index] + ",";
    }
    szoveg += termekek[termekek.length-1];
    uzenetElem.innerHTML = szoveg;
}