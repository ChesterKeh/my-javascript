/*-----------------------------------------------------------------
Challenge: 07-reverseUpcaseString
Difficulty: Basic
Prompt:
- Write a function called reverseUpcaseString that accepts a single string argument, 
then returns the string with its characters in reverse order and converts all characters to uppercase.
Examples:
reverseUpcaseString("SEI Rocks!"); //=> "!SKCOR IES" 
-----------------------------------------------------------------*/
// Your solution for 07-reverseUpcaseString here:

// //! 1th Method
// function reverseUpcaseString(TheStr) {
//     let StrArray = TheStr.split('');
//     let StrFlip = StrArray.reverse().join('').toUpperCase();
//     return StrFlip;
//   }
// //! 2nd Method
//   const reverseUpcaseString2 = str => str.split('').reverse().join('').toUpperCase();

//   console.log(reverseUpcaseString("SEI Rocks!"));
//   console.log(reverseUpcaseString2("SEI Rocks!"));

function reverseUpcaseString(x) {
  let formatWord = x.split("").reverse().join("");
  return formatWord;
}

console.log(reverseUpcaseString("SEI ROCKS!"));
