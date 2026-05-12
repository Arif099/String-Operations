// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const { reverseString, capitalizeWords } = require('./stringOperations');

const input = prompt('Type in a string of words: ');

console.log(`The reverse of "${input}" is "${reverseString(input)}".`);
console.log(
  `"${input}" with words capitalized is "${capitalizeWords(input)}".`
);
