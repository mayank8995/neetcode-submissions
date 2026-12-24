class Solution {
    /**
     * @param {number[]} gas
     * @param {number[]} cost
     * @return {number}
     */
    canCompleteCircuit(gas, cost) {
        // two pointer
    //     let n = gas.length;
    //     let start = n - 1;
    //     let end = 0;
    //    let tank = gas[start] - cost[start];
    //     while(start > end){
    //         if(tank < 0){
    //             start--;
    //             tank+= gas[start] - cost[start];
    //         }else{
    //             tank+=gas[end] - cost[end]
    //             end++;
    //         }
    //     }
    //     console.log(tank)
    //     return tank >=0 ? start : -1

    // dp
        let currentGain = 0;
        let totalGain = 0;
        let ans = 0;
        for(let i=0;i<gas.length;i++){
            currentGain+=gas[i]-cost[i];
            totalGain+=gas[i]-cost[i];
            if(currentGain < 0){
                /**
                 * For each station i, you gain gas[i] and spend cost[i] to reach the next station. If currentGain drops below 0, you couldn't make it from the candidate start to station i+1. That means no station from the old start through i can work as a start, since each of them would also run dry at that point. So you move the candidate to i+1 and reset currentGain.
                 */
                ans = i + 1;
                currentGain = 0;
            }
        }
        return totalGain >= 0 ? ans : -1
    }
}
