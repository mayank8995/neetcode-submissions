class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    findTargetSumWays(nums, target) {
        let dp = {};
        function backtrack(i,curr){
            if(`${i},${curr}` in dp) {return dp[`${i},${curr}`]}
            if(i === nums.length){
                return curr === target ? 1 : 0
            }
           dp[`${i},${curr}`] = (backtrack(i+1, curr + nums[i]) + backtrack(i+1, curr - nums[i]));

           return dp[`${i},${curr}`];
        }

        return backtrack(0,0);
    }
}
