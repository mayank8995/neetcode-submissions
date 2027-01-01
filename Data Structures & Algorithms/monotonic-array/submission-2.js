class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    isMonotonic(nums) {
        if(nums.length === 1) {return true};
        let increases = true;
        for(let i=1;i<nums.length;i++){
            if(nums[i-1] > nums[i]){
                increases = false;
                break;
            }
        }
        if(increases){return true;}
        let decrease = true
        for(let i=1;i<nums.length;i++){
            if(nums[i-1] < nums[i]){
                    decrease = false;
                    break;
            }
        }
        if(decrease){
            return true;
        }
    return false;
    }
}
