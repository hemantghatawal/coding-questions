// https://leetcode.com/problems/subarray-sum-equals-k/
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraySum = function(nums, k) {
    const prefixSums = new Map();
    let res = 0;
    let currSum = 0;

    for (let val of nums) {
        // Add current element to sum so far
        currSum += val;

        // If currSum is equal to desired sum
        // then a new subarray is found
        if (currSum === k)
            res++;

        // Check if the difference exists in the prefixSums map
        if (prefixSums.has(currSum - k))
            res += prefixSums.get(currSum - k);

        // Add currSum to the map of prefix sums
        prefixSums.set(currSum, (prefixSums.get(currSum) || 0) + 1);
    }

    return res;
};


const arr = [10, 2, -2, -20, 10];
const k = -10;
console.log(subarraySum(arr, k));