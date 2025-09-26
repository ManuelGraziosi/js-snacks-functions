/* Scrivi una funzione che accetti un array di nomi e restituisca nuovo un array con le iniziali di ogni parola dell'array fornito */

const names = ["Anna", "Luca", "Marco", "Adele", "Giovanni", "Alessandra"];


// Dichiara la funzione qui.
/**
 * 
 * @param {Array} inputArray 
 * @returns {Array}
 */

function firstLettersFromArray(inputArray) {
    const resultArray = [];
    for (let i = 0; i < inputArray.length; i++) {
        const curValue = inputArray[i];
        resultArray.push(curValue[0]);
    }
    return resultArray;
}


// Invoca la funzione qui e stampa il risultato in console
const firstLetter = firstLettersFromArray(names);
console.log("firstLetter:", firstLetter);



//Risultato atteso: ["A", "L", "M", "A", "G", "A"]