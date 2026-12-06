class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    jump(nums) {
        // DP memoization of recusrion approach
        let map = new Map();

        const dfs = (i) => {
            if(i === nums.length-1){
                return 0;
            }
            if(map.has(i)){return map.get(i)};
            if(nums[i] === 0) {return 1000000}
            let res = 1000000;
            let end = Math.min(nums.length-1, i+nums[i]);
            for(let j=i+1; j<=end;j++){
                res = Math.min(res, 1+dfs(j))
            }
            map.set(i,res);
            return res;
        }

        return dfs(0)
    }
}
