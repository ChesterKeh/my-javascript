/*-----------------------------------------------------------------
Challenge: 22-intersection
Difficulty: Intermediate
Prompt:
- Write a function named intersection that accepts two arguments which are both arrays.  The array arguments may contain any mixture of strings, numbers and/or booleans - but no reference types, i.e., objects.
- The function should return a new array containing all elements in common, including repeating element values.
- The ordering of the elements in the returned is not important.
- If there are no elements in the arrays in common,  the intersection function should return an empty array.
- The function should not mutate (change) either argument.
Examples:
intersection(['a', 1], []) //=> []
intersection(['a', 1], [true, 'a', 15]) //=> ['a']
intersection([1, 'a', true, 1, 1], [true, 1, 'b', 1]) //=> [1, true, 1]
-----------------------------------------------------------------*/
// Your solution for 22-intersection here:

function intersection(mixture1, mixture2) {
  let newArray = [];
  for (let i = 0; i < mixture1.length; i++) {
    for (let j = 0; j < mixture2.length; j++) {
      if (mixture1[i] === mixture2[j]) {
        newArray.push(mixture1[i]);
        i++;
        // break;
        j++;
      }
    }
  }
  return newArray;
}

// console.log(intersection(["a", 1], []));
// console.log(intersection(["a", 1], [true, "a", 15]));
console.log(intersection([1, "a", true, 1, 1], [true, 1, "b", 1]));
// console.log(intersection([true, 1, "b", 1], [1, "a", true, 1, 1]));

//! Simon Example //
// function intersection(x, y) {
//   let arr1 = [...x];
//   let arr2 = [...y];

//   let arrOfDuplicates = [];

//   if (arr1.length === 0 || arr2.length === 0) {
//     return [];
//   }

//   for (const item of arr1) {
//     const index = arr2.findIndex((x) => x === item);
//     if (index > -1) {
//       arrOfDuplicates.push(item);
//       arr2.splice(index, 1);
//     }
//   }

//   return arrOfDuplicates;
// }
