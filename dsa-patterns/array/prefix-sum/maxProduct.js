// https://leetcode.com/problems/maximum-product-subarray/
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function (nums) {
  let maxEndingHere = nums[0];
  let minEndingHere = nums[0];
  let result = nums[0];

  for (let i = 1; i < nums.length; i++) {
    let currentMax = Math.max(
      nums[i],
      nums[i] * maxEndingHere,
      nums[i] * minEndingHere,
    );

    let currentMin = Math.min(
      nums[i],
      nums[i] * maxEndingHere,
      nums[i] * minEndingHere,
    );

    maxEndingHere = currentMax;
    minEndingHere = currentMin;

    result = Math.max(result, maxEndingHere);
  }

  return result;
};

let nums = [2, 3, -2, 4];
console.log(maxProduct(nums));
