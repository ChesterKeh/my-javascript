/*-----------------------------------------------------------------
Challenge: 04-addList
Difficulty: Basic
Prompt:
- Write a function called addList that accepts any quantity of numbers as arguments, adds them together and returns the resulting sum.
- Assume all parameters will be numbers.
- If called with no arguments, return 0 (zero).
Examples:
add(1) //=> 1
add(1, 50, 1.23) //=> 52.23
add(7, -12) //=> -5
Hint:  Check out the Further Study section of the JS Functions lesson regarding "rest parameters"
-----------------------------------------------------------------*/
// Your solution for 04-addList here:

// //! need to modify //
// function addList() {
//   if (numbers.length === 0) {
//     return 0;
//   }
//   let sum = 0;
//   for (let i = 0; i < numbers.length; i++) {
//     sum += numbers[i];
//   }
//   return numbers;
// }

// console.log(addList(1));

function addList(...numbers) {
  let num = 0;
  if (numbers.length === 0) {
    return 0;
  }
  for (i = 0; i < numbers.length; i++) {
    num += numbers[i];
  }
  return num;
}

console.log(addList(1, 50, 1.23));
