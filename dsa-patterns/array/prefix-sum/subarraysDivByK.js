// https://leetcode.com/problems/subarray-sums-divisible-by-k/
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */

var subarraysDivByK = function(nums, k) {
  const remainderMap = new Map();

  // Empty prefix sum
  remainderMap.set(0, 1);

  let currSum = 0;
  let result = 0;

  for (let num of nums) {
    currSum += num;

    // Handle negative numbers
    let remainder = ((currSum % k) + k) % k;

    // Count previous occurrences of this remainder
    result += remainderMap.get(remainder) || 0;

    // Store/update remainder frequency
    remainderMap.set(
      remainder,
      (remainderMap.get(remainder) || 0) + 1
    );
  }

  return result;
};

console.log(subarraysDivByK([4, 5, 0, -2, -3, 1], 5));
// Output: 7




const arr = [4,5,0,-2,-3,1]
const k = 5;
console.log(subarraysDivByK(arr, k));