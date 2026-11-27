class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const dict = new Map<number,number>()
        
        for(let i=0; i<nums.length; i++){
            const num = nums[i]
            const ideal= target-num
            if(dict.has(ideal)){
                return [i,dict.get(ideal)]

            }else{
                dict.set(num,i)
            }

        }
      
        
        return []
    }
}
