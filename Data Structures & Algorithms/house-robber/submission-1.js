class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        let profit_if_previous_house_not_included = 0;
        let profit_if_previous_house_included = 0;
        for(let n of nums){
            let temp = Math.max(profit_if_previous_house_not_included+n,profit_if_previous_house_included);
            profit_if_previous_house_not_included = profit_if_previous_house_included;
            profit_if_previous_house_included = temp
        }
        return profit_if_previous_house_included
    }
}
