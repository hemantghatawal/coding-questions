// https://leetcode.com/problems/contiguous-array/
/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaxLength = function (nums) {
  const hashMap = new Map([[0, -1]]);
  let sum = 0;
  let maxLength = 0;

  for (let i = 0; i < nums.length; i++) {
    sum += nums[i] === 0 ? -1 : 1;
    if (hashMap.has(sum)) {
      maxLength = Math.max(i - hashMap.get(sum), maxLength);
    } else {
      hashMap.set(sum, i);
    }
  }

  return maxLength;
};

console.log(findMaxLength([0, 0, 1]));
