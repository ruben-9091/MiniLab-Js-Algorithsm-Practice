// Ejercicio 1 - Numero primo

let n = 12;
let isPrime = true;

for (i=2; i<n; i++) {
  if (n%i === 0) {
    isPrime = false
  }
 } 
console.log(isPrime); // Expected output: true

//Ejercicio 2

let n = 5;
let result = 1;
// Your code here
for (i=1; i<=n; i++) {
  result *= i
}
console.log(result); // Expected output: 120


//Ejercicio  3

let text = 'Ironhack is amazing';
let count = 0;
// Your code here

for (i = 0; i < text.length; i++) {
  if ('aeiou'.includes(text[i].toLowerCase())) {
    count ++
  }
 } 
console.log(count); // Expected output: 7

//Ejercicio 4 - Cifrado Cesar

let message = 'hello';
let shift = 3;
let encrypted = ""

for (let i=0; i<message.length; i++) {
    let char = message.charAt(i)
    let number = char.charCodeAt(0) 
    let pos = number - 97
    let newpos = (pos + shift) % 26;
    let newchar = String.fromCharCode (newpos + 97)
    encrypted += newchar
}

console.log(encrypted); // Expected output: 'khoor'

//variante

let message = 'hello';
let shift = 3;
const alphabet = "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyz"
let encrypted = ""

for (let i=0; i<message.length; i++) {
    let char = message[i]
    let pos = alphabet.indexOf(char)
    let newChar = alphabet [pos + shift]
    encrypted += newChar
}

console.log(encrypted); // Expected output: 'khoor'


//Ejercicio 5 - Palindromo

let word = 'racecar';
let newWord = word.toLowerCase()
let isPalindrome = true

for (let i=0; i<(newWord.length -1)/2; i++) {
    if (newWord[i] === newWord[newWord.length -1 -i]) {
        isPalindrome = true
    } else {
        isPalindrome = false
        break
    }
}

console.log(isPalindrome); // Expected output: true



// Ejercicio 6 - Sumar digitos

let num = 1234;
let numStr = num.toString()
let digitSum = 0

for (let i=0; i<numStr.length; i++) {
    let sum = numStr[i]
    let number = Number(sum)
    digitSum += number
}
// Your code here

console.log(digitSum); // Expected output: 10

// Ejercicio 7 - Piramide centrada

let n = 5;

for (let i=1; i<=n ; i++) {
  let space = n - i
  let hash = 2*i - 1
  
  let row = " ".repeat(space) + "#".repeat(hash);
  console.log (row)
}


//Ejercicio 8

let text = 'Ironhack is amazing';
let newText = text.toLowerCase()
let consonants = 0;
let vowels = 'aeiou';

for (let i = 0; i < newText.length; i++) {
  let char = newText[i];
  if (char >= 'a' && char <= 'z') {
    if (!vowels.includes(char)) {
      consonants++;
    }
  }
}

console.log(consonants);

//Ejercicio 9 
let sentence = 'I love learning JavaScript at Ironhack';

let words = sentence.split(' '); //split(' ') — divide el string en un array cada vez que encuentra un espacio, dando como resultado ['I', 'love', 'learning', 'JavaScript', 'at', 'Ironhack']
let wordCount = words.length;

console.log(wordCount);

//Ejercicio 10 

let sentence = 'hello cruel world';
let capitalized = '';

for (let i = 0; i < sentence.length; i++) {
  if (i === 0 || sentence[i - 1] === ' ') {
    capitalized += sentence[i].toUpperCase();
  } else {
    capitalized += sentence[i];
  }
}

console.log(capitalized); // Expected output: 'Hello Cruel World'

//Ejercicio 11

let buildings = '3_7_8_3_6_1';
let seaViews = 0;
let maxHeight = 0;
let currentNumber = '';

for (let i = buildings.length - 1; i >= 0; i--) {
  if (buildings[i] !== '_') {
    currentNumber = buildings[i] + currentNumber;
  }

  if (buildings[i] === '_' || i === 0) {
    let height = Number(currentNumber);

    if (height > maxHeight) {
      seaViews++;
      maxHeight = height;
    }

    currentNumber = '';
  }
}

console.log(seaViews); // Expected output: 3


