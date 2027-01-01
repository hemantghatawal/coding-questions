class Solution:
    def majorityElement(self, nums: list[int]) -> int:
        n = len(nums)
        map = {}

        if n == 1: return nums[0]

        for i in nums:
            if i in map:
                map[i] += 1
                if map[i] > (n/2):
                    return i
            else:
                map[i] = 1


solMajorityElement = Solution()

print("ans =>", solMajorityElement.majorityElement([1]))