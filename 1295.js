// 1295. Find Numbers with Even Number of Digits
// Given an array nums of integers, return how many of them contain an even number
//  of digits.
// Example 1:
// Input: nums = [12,345,2,6,7896]
// Output: 2

var findNumbers = function(nums) {
    let max=0;
    for(let i=0;i<nums.length;i++){
        nums[i]=nums[i].toString();
            if(nums[i].length%2==0){
                max++;
            }
    }
    return max;
};