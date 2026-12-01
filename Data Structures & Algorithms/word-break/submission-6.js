class Solution {
    /**
     * @param {string} s
     * @param {string[]} wordDict
     * @return {boolean}
     */
    wordBreak(s, wordDict) {
        let memo = {[s.length]: true}
        const dfs = (i) => {
            if(i in memo){
                return memo[i];
            }
            for(let word of wordDict){
                if(i + word.length <= s.length && s.substring(i,i+word.length) === word){
                   if(dfs(i + word.length)){
                     memo[i] = true;
                     return true;
                   }
                }
            }
            memo[i] = false;
            /**
             * Why memo[i] = false is needed

The memo has to answer "have I already solved this?" The check if (i in memo) only works if every solved position is stored. A false result is a solved answer too. If you skip storing it, i in memo is false and the function recomputes the same position again.
Without it, the cache only helps for successes. true returns early, so it's written before returning. false only comes out after the loop finishes, so it has to be written explicitly at the end. Otherwise a dead end gets re-explored every time it's reached.
Performance. Without the false entries, many different splits can lead to the same dead-end index. Each of those paths is explored again, which can grow exponentially. With the entries, each index is solved once, so the work is roughly O(n × m) substring checks, where n is the string length and m is the number of words.
Correctness is the same either way. Storing false doesn't change the result. It only avoids repeated work.
             */
            return false;
        }
        return dfs(0)
    }
}
