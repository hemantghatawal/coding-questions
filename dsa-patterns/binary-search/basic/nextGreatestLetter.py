# https://leetcode.com/problems/find-smallest-letter-greater-than-target/
class Solution:
    def nextGreatestLetter(self, letters: list[str], target: str) -> str:
        left = 0
        right = len(letters) - 1
        gt = letters[0]

        if target >= letters[right]: 
            return letters[0]

        if target < letters[left]:
            return letters[0]
    

        while(left <= right):
            mid = (right + left) // 2
                
            if letters[mid] > target:
                gt = letters[mid]
                right = mid - 1
            else:
                left = mid + 1
        
        return gt


nextGreatestLetterSol = Solution()

print("ans => ",nextGreatestLetterSol.nextGreatestLetter(["c", "f", "f", "f", "j"], "f"))
