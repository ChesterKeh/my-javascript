/*-----------------------------------------------------------------
Challenge: 13-mumble
Difficulty: Intermediate
Prompt:
- Write a function called mumble that accepts a single string argument.
- The function should return a string that has each character repeated the number of times according to its position within the string arg. 
 In addition, each repeated section of characters should be separated by a hyphen (-).
- Examples describe it best..
Examples:
mumble('X'); //=> 'X'
mumble('abc'); //=> 'a-bb-ccc'
mumble('121'); //=> '1-22-111'
mumble('!A 2'); //=> '!-AA-   -2222'
-----------------------------------------------------------------*/
// Your solution for 13-mumble here:

function mumble(single) {
  let word = single.split("");
  let result = "";
  //split the word up
  //create an empty array to store values

  //first loop, goes through the split
  //second loop checks the position of the array and repeat the amount of time.
  for (let i = 0; i < word.length; i++) {
    for (let j = 0; j <= i; j++) {
      result += word[i];
      //word position/Str, is then added to result empty array.
    }
    if (i < word.length - 1) {
      result += "-";
      //moves back 1 cell and add '-'
    }
  }
  return result;
}

//! Alternative solution
// const mumble = (str) =>
//   str
//     .split("")
//     .map((x, idx) => x.repeat(idex + 1))
//     .join("-");

console.log(mumble("X"));
console.log(mumble("abc"));
console.log(mumble("121"));
console.log(mumble("!A 2"));
