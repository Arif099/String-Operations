Challenge: Create a module called `stringOperations` that contains two functions `reverseString` and `capitalizeWords`. The `reverseString` function should take a string as input and return it reversed. The `capitalizeWords` function should take a string as input and return it with all words capitalized.

Instructions:
1. Create a new JavaScript file called `stringOperations.js`.
2. Inside the `stringOperations.js` file, create a function called `reverseString` that takes one parameter: `inputString`.
3. Inside the `reverseString` function, use a `for of` loop to iterate through the characters of the input string in reverse order, appending each character to a new variable called `reversedString`.
4. Return the reversed string.
5. Create another function called `capitalizeWords` that takes one parameter: `inputString`.
6. Inside the `capitalizeWords` function, split the input string into words using the `split()` method with a space delimiter. Use a `for of` loop to iterate through the words, capitalizing the first character of each word and appending the rest of the word to the capitalized character.
7. Join the words back together using the `join()` method, and return the result.
8. Export both functions using the `module.exports` syntax.
9. In another JavaScript file called `index.js`, import the functions from the `stringOperations` module.
10. Use template literals to display the results of calling the `reverseString` and `capitalizeWords` functions in descriptive messages using `console.log()`.

Example of expected output:

```javascript
const input = "hello world";
console.log(`The reverse of "${input}" is "${reverseString(input)}".`);
console.log(`"${input}" with words capitalized is "${capitalizeWords(input)}".`);

// Output:
// The reverse of "hello world" is "dlrow olleh".
// "hello world" with words capitalized is "Hello World".
```