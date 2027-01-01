class Solution:
    def majorityElement(self, nums: list[int]) -> int:
        cnt = 0
        el = nums[0]

        for i in nums:
            if cnt == 0:
                cnt = 1
                el = i
            elif i == el:
                cnt+=1
            else:
                cnt-=1
        
        return el
        

solMajorityElement = Solution()

print("ans =>", solMajorityElement.majorityElement([2,2,1,1,1,2,2]))