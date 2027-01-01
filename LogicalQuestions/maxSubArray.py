class Solution:
    def maxSubArray(self, nums: list[int]) -> int:
        max = nums[0]
        sum = 0

        for i in nums:
            sum = sum + i

            if sum > max:
                max = sum

            if sum < 0:
                sum = 0
        
        return max

solMaxSubArray = Solution()

print(solMaxSubArray.maxSubArray([-1]))
