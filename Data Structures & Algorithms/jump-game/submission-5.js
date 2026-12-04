class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canJump(nums) {
        // dp memoization
//         let memo = {}
//    const dfs = (i) => {
//             if (i === nums.length - 1) {
//                 return true;
//             }
//             if(i in memo){
//                 return memo[i]
//             }
//             const end = Math.min(nums.length - 1, i + nums[i]);
//             for (let j = i + 1; j <= end; j++) {
//                 if (dfs(j)) {
//                 memo[i] = true
//                     return true;
//                 }
//                 memo[i] = false
//             }
//             return false;
//         };

//         return dfs(0);
// greeedy
        let goal_post = nums.length-1;
        for(let i=nums.length-1;i>=0;i--){
            if(i+nums[i] >= goal_post){
                goal_post = i
            }
        }

        return goal_post > 0 ? false : true
    }

}
