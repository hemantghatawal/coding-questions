// https://leetcode.com/problems/length-of-last-word/
/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function (s) {
  let str = s.trimEnd();

  let count = 0
  for (let i = str.length - 1; i >= 0; i--) {
    if(str[i] !== " "){
        count++
    } else {
        break
    }
  }
  return count
};

console.log(lengthOfLastWord("a"));
