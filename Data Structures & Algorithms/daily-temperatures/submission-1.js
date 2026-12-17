class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        let result = new Array(temperatures.length).fill(0);
        let stack = [];
        for(let i=0;i<temperatures.length;i++){
            // find greater temp then move beackward to track and update result array by popping stack
            while(stack.length > 0 && temperatures[i] > temperatures[stack.at(-1)]){
                const ind = stack.pop();
                const res = i - ind
                result[ind] = res;
            }
            stack.push(i)
        }
        return result
    }
}
