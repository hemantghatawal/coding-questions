class Solution:
    def majorityElement(self, nums: list[int]) -> int:
        n = len(nums)
        map = {}

        for i in nums:
            if i in map:
                map[i] += 1
            else:
                map[i] = 1
        
        # print(map)
        res = []
        for i in map:
            if map[i] > n // 3:
                res.append(i)
            # print(res)

        return res


solMajorityElement = Solution()

print("ans =>", solMajorityElement.majorityElement([1]))