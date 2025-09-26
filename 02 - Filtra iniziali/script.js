/* Scrivi una funzione che accetti un'array di stringhe e una lettera e restituisca un array contenente solo le parole che iniziano con quella lettera */

const names = ["Anna", "Luca", "Marco", "Adele", "Laura", "Alessandra"];


// Dichiara la funzione qui.

/**
 * 
 * @param {Array} inputArray 
 * @param {String} startLetter
 * @returns {Array}
 */
function searchValueWithChosenIntial(inputArray, startLetter) {
    const resultArray = [];
    for (let i = 0; i < inputArray.length; i++) {
        const curValue = inputArray[i];
        if (curValue[0] === startLetter.toLowerCase() || curValue[0] === startLetter.toUpperCase()) {
            resultArray.push(curValue);
        }
    }
    return resultArray;
}


// Invoca la funzione qui e stampa il risultato in console
const searchedWord = searchValueWithChosenIntial(names, "A");
console.log("searchedWord:", searchedWord);


//Risultato atteso se si passa la lettera A: ["Anna", "Adele", "Alessandra"]