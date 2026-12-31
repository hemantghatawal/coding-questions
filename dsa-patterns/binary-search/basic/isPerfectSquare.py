class Solution:
    def isPerfectSquare(self, num: int) -> bool:
        left = 1
        right = num
        while(left <= right):
            mid = (right + left) // 2
            sqr = mid * mid
            # print(mid, sqr)
            if sqr == num: 
                return True
            elif sqr > num:
                right = mid - 1
            elif sqr < num:
                left = mid + 1 

        return False

solIsPerfectSquare = Solution()

print(solIsPerfectSquare.isPerfectSquare(14))