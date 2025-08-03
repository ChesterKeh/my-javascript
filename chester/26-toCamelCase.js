/*-----------------------------------------------------------------
Challenge: 26-toCamelCase
Difficulty:  Intermediate
Prompt:
- Write a function called toCamelCase that accepts a single string as argument.

- The toCamelCase function should return the string as camel-cased, removing each _ or - characters
 and capitalizing the character following the _ or -.

Hints:
- This is a great challenge for using regular expressions combined with the String.replace method.
Examples:
toCamelCase( 'wdi-rocks' ) // => 'wdiRocks'
toCamelCase( 'banana_Turkey_potato' ) // => 'bananaTurkeyPotato'
toCamelCase( 'Mama-mia' ) // => 'MamaMia'
toCamelCase( 'A_b_c' ) // => 'ABC'
-----------------------------------------------------------------*/
// Your solution for 26-toCamelCase here:

//! my soltuionm without toUpperCase
// function toCamelCase(str) {
//   const newStr = str.split(/[-_]/).join("");
//   return newStr;
//

//! brendon's answer //

function toCamelCase(str) {
  const charArray = str.split("");
  let returnStr = "";
  let capsNextChar = false;

  for (let char of charArray) {
    if (char === "_" || char === "-") {
      capsNextChar = true;
      continue;
    }

    if (capsNextChar) {
      capsNextChar = false;
      returnStr += char.toUpperCase();
    } else {
      returnStr += char;
    }
  }
  return returnStr;
}

//The forward slashes / / mark the beginning and end of the regular expression.

console.log(toCamelCase("wdi-rocks"));
console.log(toCamelCase("banana_Turkey_potato"));
console.log(toCamelCase("Mama-mia"));
console.log(toCamelCase("A_b_c"));
