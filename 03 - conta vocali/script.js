/* Scrivi una funzione che accetti una stringa e restituisca il numero di vocali contenute al suo interno */

const word = 'javascript';
const word2 = "supercalifragilistichespiralidoso";

// Dichiara la funzione qui.
function vocalCounter(word) {
    let resultCounter = 0;
    for (let i = 0; i < word.length; i++) {
        const curLetter = word[i];
        if (curLetter.toLowerCase() === "a" || curLetter.toLowerCase() === "e" || curLetter.toLowerCase() === "i" || curLetter.toLowerCase() === "o" || curLetter.toLowerCase() === "u") {
            resultCounter += 1;
        }
    }
    return resultCounter;
}


// Invoca la funzione qui e stampa il risultato in console
// const numberOfVocals = vocalCounter("supercalifragilistichespiralidoso")
const numberOfVocals = vocalCounter(word);
console.log(`numberOfVocals("${word}"): ${numberOfVocals}`);

const numberOfVocals2 = vocalCounter(word2);
console.log(`numberOfVocals("${word2}"): ${numberOfVocals2}`);



//Risultato atteso se si passa 'javascript': 3 (a, a, i)