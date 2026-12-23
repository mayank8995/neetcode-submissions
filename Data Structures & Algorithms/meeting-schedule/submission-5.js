/**
 * Definition of Interval:
 * class Interval {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @returns {boolean}
     */
    canAttendMeetings(arr) {
        if(!arr.length) {return true}
       arr.sort((a,b) => a.start-b.start);
        let prevEnd = arr[0].end;
        
        for(let i=1; i< arr.length; i++){
            if(prevEnd > arr[i].start){
                return false;
            }
            else{
                prevEnd = Math.max(prevEnd, arr[i].end)
            }
        }
        return true;
    }
}
