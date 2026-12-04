class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canJump(nums) {
        let memo = {}
   const dfs = (i) => {
            if (i === nums.length - 1) {
                return true;
            }
            if(i in memo){
                return memo[i]
            }
            const end = Math.min(nums.length - 1, i + nums[i]);
            for (let j = i + 1; j <= end; j++) {
                if (dfs(j)) {
                memo[i] = true
                    return true;
                }
                memo[i] = false
            }
            return false;
        };

        return dfs(0);
    }
}
