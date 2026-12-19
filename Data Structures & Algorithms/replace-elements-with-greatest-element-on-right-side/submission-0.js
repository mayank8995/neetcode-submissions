class Solution {
    /**
     * @param {number[]} arr
     * @return {number[]}
     */
    replaceElements(arr) {
        let result = [];
        for(let i=0;i<arr.length-1;i++){
            result.push(Math.max(...arr.slice(i+1,arr.length)))
        }
        result.push(-1)
        return result;
    }
}
