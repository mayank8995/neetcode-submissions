class Solution {
    /**
     * @param {number[][]} pairs
     * @return {number}
     */
    findLongestChain(pairs) {
    pairs.sort((a,b) => a[1]-b[1])
    let prevEnd = pairs[0][1];
    let count = 1;
    for(let i=1; i < pairs.length; i++){
        if(prevEnd < pairs[i][0]){
            prevEnd = pairs[i][1];
            count++;
        }
        
    }
    return count;
    }
}
