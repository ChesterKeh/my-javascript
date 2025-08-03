/*-----------------------------------------------------------------
Challenge: 08-removeEnds
Difficulty: Basic
Prompt:
- Write a function called removeEnds that accepts a single string argument, then returns the a string with the first and last characters removed.
- If the length of the string argument is less than 3, return an empty string.
Examples:
removeEnds('SEI Rocks!'); //=> "EI Rocks"
removeEnds('a'); //=> "" (empty string)
-----------------------------------------------------------------*/
// Your solution for 08-removeEnds here:

// function removedEnds(x) {
//   if (x.length < 3) {
//     return "";
//   }
//   let word = x.slice(1, -1);
//   return word;
// }

// console.log(removedEnds("Chicken"));
// console.log(removedEnds("SEI Rocks!"));
// console.log(removedEnds("a"));

function removeEnds(x) {
  if (x < 3) {
    return "";
  }
  let word = x.slice(1, -1);
  return word;
}
console.log(removeEnds("Chicken"));
console.log(removeEnds("SEI Rocks!"));
console.log(removeEnds("a"));
