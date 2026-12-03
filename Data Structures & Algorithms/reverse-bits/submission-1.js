class Solution {
    /**
     * @param {number} n - a positive integer
     * @return {number} - a positive integer
     */
    reverseBits(n) {
        let result = 0;
        for(let i=0;i<32;i++){
            result = (result << 1) | (n&1);
           /** The bug is that JavaScript's << and >> work on signed 32-bit integers. When the reversed bit lands in position 31, which happens for any n with its lowest bit set, result becomes negative. For example, n = 1 gives -2147483648 instead of 2147483648.

the unsigned shift >>> and convert the result back to unsigned at the end**/
            n = n >>> 1;
        }
        return result >>> 0
    }
}
