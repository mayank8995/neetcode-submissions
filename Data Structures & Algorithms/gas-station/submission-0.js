class Solution {
    /**
     * @param {number[]} gas
     * @param {number[]} cost
     * @return {number}
     */
    canCompleteCircuit(gas, cost) {
        let n = gas.length;
        let start = n - 1;
        let end = 0;
       let tank = gas[start] - cost[start];
        while(start > end){
            if(tank < 0){
                start--;
                tank+= gas[start] - cost[start];
            }else{
                tank+=gas[end] - cost[end]
                end++;
            }
        }
        console.log(tank)
        return tank >=0 ? start : -1
    }
}
