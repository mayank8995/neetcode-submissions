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
     * @returns {number}
     */
    minMeetingRooms(intervals) {
        let start = intervals.map((i) => i.start).sort((a,b) => a-b);
        let end = intervals.map((i) => i.end).sort((a,b) => a-b);
        let s=0;
        let e=0;
        let room=0;
        while(s<start.length){
            if(start[s] < end[e]){
                room++; // no room is free so increase the room
            }else{
                e++; // room got freed
            }
            s++;

        }
        return room;
    }
}
