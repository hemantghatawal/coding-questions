// https://leetcode.com/problems/remove-element/
/**
 * @param {number[]} nums
 * @param {number} val
 * @return {number}
 */
var removeElement = function (nums, val) {
  let left = 0;
  let right = nums.length - 1;
  let count = 0

  while (left !== right) {
    while (nums[right] === val) {
      right--;
      count++
    }

    if (nums[left] === val) {
        count++
        console.log(val, count)
      nums[left] = nums[right];
      nums[right] = val;
      right--;
    }
    left++;
  }

  return nums.slice(0, nums.length - count);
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
