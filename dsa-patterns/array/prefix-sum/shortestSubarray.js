// https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var shortestSubarray = function (nums, k) {
  const prefixSums = new Map();
  let minSub = 0;
  let sum = 0;

  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];

    if (prefixSums.has(sum)) {
      minSub = Math.min(i - prefixSums.get(sum), minSub);
    } else {
      prefixSums.set(sum, i);
    }
  }

  return res;
};

console.log(shortestSubarray([2, -1, 2], 3));
