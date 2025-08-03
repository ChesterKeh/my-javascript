/*-----------------------------------------------------------------
Challenge: 03-sumNumbers
Difficulty: Basic
Prompt:
- Write a function called sumNumbers that accepts a single array of numbers and returns the sum of the numbers in the array.
- If the array is empty, return 0 (zero).
Examples:
sumNumbers([10]) //=> 10
sumNumbers([5, 10]) //=> 15
sumNumbers([2, 10, -5]) //=> 7
sumNumbers([]) //=> 0
-----------------------------------------------------------------*/
// Your solution for 03-sumNumbers here:

function sumNumbers([]){

}

// function sumNumbers (numArray) {
//     if (numArray === 0 && typeof numArray === 'numbers' ){
//     return 0;
//     }else{
//     let sum = 0;
//     for (let i = 0; i < numArray.length; i++ ){
//         sum += numArray[i];
//     }
//     return sum;
//     }

// }

// console.log(sumNumbers(['lmao']))

//! Dan's solution, study it
// //! better than mine//
// function sumNumbers(nums){
//     let sum = 0;
//     for (nums of nums){
//             sum += nums;
//     }
//     return sum;
// }

// function sumNumbers(nums) {
//   let sum = 0;
//   for (let i = 0; i < nums.length; i++) {
//     if (nums[i] === 0) {
//       return 0;
//     }
//     sum += nums[i];
//   }
//   return sum;
// }

// console.log(sumNumbers([5]));
