class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if(s.length!=t.length) return false
        const dict=new Map<string,number>

        //1.-first loop
        for(let i = 0; i<s.length; i++){
            const letter= s[i]
            if(dict.has(letter)){
                dict.set(letter,dict.get(letter)+1)
            }else{
                dict.set(letter,1)
            }

        }

        //2.-second loop
        for(let i=0; i<t.length; i++){
            const letter= t[i]
            if(dict.get(letter)>0){
                dict.set(letter,dict.get(letter)-1)
            }else{
                return false
            }
            

        }
    
        

        return true
    }
}
