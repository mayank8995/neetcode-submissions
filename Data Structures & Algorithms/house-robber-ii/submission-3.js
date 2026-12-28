class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
       if(nums.length === 1) {return nums[0]}
    let profit_if_previous_house_not_included = 0;
        let profit_if_previous_house_included = 0;
        for(let i=1;i<nums.length;i++){
            let temp = Math.max(profit_if_previous_house_not_included+nums[i],profit_if_previous_house_included);
            profit_if_previous_house_not_included = profit_if_previous_house_included;
            profit_if_previous_house_included = temp
        }
        let maxP = profit_if_previous_house_included;
         profit_if_previous_house_not_included = 0;
         profit_if_previous_house_included = 0;
         for(let i=0;i<nums.length-1;i++){
            let temp = Math.max(profit_if_previous_house_not_included+nums[i],profit_if_previous_house_included);
            profit_if_previous_house_not_included = profit_if_previous_house_included;
            profit_if_previous_house_included = temp
        }

        return Math.max(maxP, profit_if_previous_house_included)
    }
}

        