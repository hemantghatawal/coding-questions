// https://leetcode.com/problems/remove-element/
/**
 * @param {number[]} nums
 * @param {number} val
 * @return {number}
 */
var removeElement = function (nums, val) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    if (nums[left] === val) {
      nums[left] = nums[right];
      right--;
    } else {
      left++;
    }
  }

  return left;
};

// var removeElement2 = function(nums, val){
//     let newArray = []
//     for(let i = 0 ; i < nums.length; i++){
//         if(nums[i] !== val){
//             newArray.push(nums[i])
//         }
//     }

//     return newArray

// }
console.log(removeElement([3,2,2,3], 3));
