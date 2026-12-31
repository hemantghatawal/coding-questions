class Solution:
    def arrangeCoins(self, n: int) -> int:

        coins = n
        stair = 0
        while(coins >= 0):
            coins = coins - stair
            print(coins, stair)
            if coins < 0:
                return stair - 1

            stair += 1



solArrangeCoins = Solution()

print("ans =>", solArrangeCoins.arrangeCoins(1))