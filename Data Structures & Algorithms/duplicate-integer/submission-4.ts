class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const list = new Set([])


        for(let i = 0; i<nums.length;i++){
            const num=nums[i]
            if(list.has(num)){
                return true
            }
            list.add(num)

        }

        return false
      
    }
    
}
