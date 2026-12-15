// https://leetcode.com/problems/contiguous-array/
/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaxLength = function (nums) {
  let hashMap = {};
  let sum = 0;
  let maxLength = 0;
  for (let i = 0; i < nums.length; i++) {
    sum += nums[i] === 0 ? -1 : 1;

    if (sum === 0) {
      maxLength = i + 1;
    }
    console.log("He =>", sum, hashMap[sum], hashMap)
    if (hashMap[sum] !== undefined) {
      console.log("===>", i - hashMap[sum]);
      maxLength = Math.max(i - hashMap[sum], maxLength);
    } else {
      hashMap[sum] = i;
    }

  }

  return maxLength;
};

console.log(findMaxLength([0, 0, 1]));
