// https://leetcode.com/problems/two-sum/description/
/**
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (numbers, target) {
  const map = new Map();

  for (let i = 0; i < numbers.length; i++) {
    const remaining = target - numbers[i];

    if (map.has(remaining)) {
      return [map.get(remaining), i];
    }
    map.set(numbers[i], i);
  }
};

console.log(twoSum([3, 2, 4], 6));
