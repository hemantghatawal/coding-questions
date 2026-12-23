class Solution:
    def findMin(self, nums: list[int]) -> int:
        left = 0
        right = len(nums) - 1
        
        while left < right:
            mid = (left + right) // 2

            if nums[mid] > nums[right]:
                left = mid + 1
            else:
                right = mid

        return nums[left]

        
    
findMinSol = Solution()

print( findMinSol.findMin([11,13,15,17,0,1,2,3,4,5,6,7,8]))