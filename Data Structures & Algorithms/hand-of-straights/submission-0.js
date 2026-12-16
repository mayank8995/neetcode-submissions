class Solution {
    /**
     * @param {number[]} hand
     * @param {number} groupSize
     * @return {boolean}
     */
    isNStraightHand(hand, groupSize) {
        if(hand.length % groupSize !== 0) {return false}
        let map = new Map();
        hand.sort((a,b) => a-b);
        hand.forEach((it) => map.has(it) ? map.set(it, (map.get(it) ?? 0) + 1) : map.set(it,1))
        for(let i=0;i<hand.length;i++){
            let n = hand[i];
            if(map.get(n) === 0){
                continue;
            }
            for(let k=0;k<groupSize;k++){
                if(!(map.has(n+k) && map.get(n+k) > 0)) {
                    return false;
                }
                map.set(n+k, map.get(n+k)-1)
            }
        }

        return true;
    }
}
