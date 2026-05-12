function reverseString(inputString) {
  let reversedString = '';

  for (let char of inputString.split('').reverse()) {
    reversedString += char;
  }
  return reversedString;
}

function capitalizeWords(inputString) {
  const words = inputString.split(' ');
  let capitalizedWords = [];

  for (let word of words) {
    const capitalizedWord = word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    capitalizedWords.push(capitalizedWord);
  }
  return capitalizedWords.join(' ');
}

module.exports = { reverseString, capitalizeWords };
