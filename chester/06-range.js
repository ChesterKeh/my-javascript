/*-----------------------------------------------------------------
Challenge: 06-range
Difficulty: basic
Prompt:
- Write a function called range that accepts two integers as arguments and returns an 
array of integers starting with the first argument up to one less than the second argument.
- The range function must be called with the first argument less than or equal to the second argument, 
otherwise return the string "First argument must be less than second".
Examples:
range(1,4) //=> [1,2,3]
range(-2, 3) //=> [-2,-1,0,1,2]
range(1,1) //=> []
range(5,2) //=> "First argument must be less than second"
-----------------------------------------------------------------*/
// Your solution for 06-range here:

// function range (a,b) {
//     if(a <=b){
//         const result = [];
//         for ( let i = a; i < b; i++){
//         result.push(i)
//     }
//     return result;
//     }else{
//         return "First argument must be less than second";
//     }
// }

// console.log(range(1,4));

function range(a, b) {
  let results = [];
  if (a <= b) {
    for (let i = a; i < b; i++) {
      results.push(i);
    }
    return results;
  } else {
    return "First argument must be less than second";
  }
}

console.log(range(1, 4));
console.log(range(-2, 4));
console.log(range(1, 1));
console.log(range(5, 1));
