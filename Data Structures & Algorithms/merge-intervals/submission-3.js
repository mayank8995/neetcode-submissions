class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals) {
        intervals.sort((a,b) => a[0] - b[0])
        let result = [intervals[0]];
        for(let i=1;i<intervals.length;i++){
            let endInterval = result[result.length-1][1];
            if(endInterval >= intervals[i][0]){ // end hone se pehle start ho gaya so overlapping so update the result last interval
                result[result.length-1][1] = Math.max(endInterval, intervals[i][1]);
            }else{
                result.push(intervals[i])
            }
        }
        return result;
    }
}
