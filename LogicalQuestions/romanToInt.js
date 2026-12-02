/**
 * @param {string} s
 * @return {number}
 */
let romanMap = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000,
};

var romanToInt = function (s) {
  let num = 0;
  for (let i = 0; i < s.length; i++) {
    if (romanMap[s[i]] < romanMap[s[i + 1]]) {
      num -= romanMap[s[i]];
    } else {
      num += romanMap[s[i]];
    }
  }
  return num;
};
console.log(romanToInt("MMXXIV"));
