/*-----------------------------------------------------------------
Challenge: 09-charCount
Difficulty: Basic
Prompt:
- Write a function named charCount that accepts a single string argument and returns an object that represents the count of each character in the string.
- The returned object should have keys that represent the character with its value set to the how many times the character appears in the string argument.
- Upper and lower case characters should be counted separately.
- Space characters should be count too.
Examples:
charCount('hello') //=> { h: 1, e: 1, l: 2, o: 1 }
charCount('Today is fantastic!') //=> { T: 1, o: 1, d: 1, a: 3, y: 1, ' ': 2, i: 2, s: 2, f: 1, n: 1, t: 2, c: 1, '!': 1 }
-----------------------------------------------------------------*/
// Your solution for 09-charCount here:

// function charCount(word) {
//   const word = "Word";

//   for (let i = 0; i < word.length; i++) {
//     word[i].charAt(0);
//     console.log(word);
//   }
//   return;
// }

// charCount("pizza");

//? Different method for for loops //
// const number = [1, 5, 2];
// const sum2 = (number) => {
//   if (number.length === 0) {
//     return 0;
//   }
//   const reduced = numbers.slice(1);
//   return numbers[0] + sum2(reduced)
// };

function charCount(singleStr) {
  let word = singleStr;
  for (let i = 0; i < singleStr.length; i++) {
    word[i].charAt(0);
    console.log(word);
  }
  return;
}

charCount("Pizza");
