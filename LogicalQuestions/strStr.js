// https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/
/**
 * @param {string} haystack
 * @param {string} needle
 * @return {number}
 */
var strStr = function (haystack, needle) {
  for (let i = 0; i < haystack.length; i++) {
    let count = 0;
    for (let j = 0; j < needle.length; j++) {
      if (needle[j] === haystack[i + j]) {
        count++;
        console.log(haystack[i + j]);
        console.log(count);
        if (count === needle.length) {
          return i;
        }
      } else {
        break;
      }
    }
  }
  return -1;
};

console.log(strStr("leetcode", "cc"));
