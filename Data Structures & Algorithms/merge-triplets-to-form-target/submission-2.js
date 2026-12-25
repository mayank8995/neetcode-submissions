class Solution {
    /**
     * @param {number[][]} triplets
     * @param {number[]} target
     * @return {boolean}
     */
    mergeTriplets(triplets, target) {
        let found = [false, false,false];
        for(let t of triplets){
            if(t[0] > target[0] || t[1] > target[1] || t[2] > target[2]){
                continue;
            }
            for(let j=0;j<3;j++){
                 if(t[j] === target[j]){ // becuase all elements now less than or equal to target if elemetn equals target then we will got the answer
                    found[j] = true
                }
            }
        }
        return found[0] && found[1] && found[2]
    }
}