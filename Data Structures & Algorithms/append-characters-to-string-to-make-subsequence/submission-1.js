class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {number}
     */
    appendCharacters(s, t) {
        let p1 = 0;
        let p2 = 0;
        while(p1 < s.length){
            if(s[p1] === t[p2]){
                p1++;
                p2++;
            }else{
                p1++;
            }
        }

        return t.length - p2
    }
}
