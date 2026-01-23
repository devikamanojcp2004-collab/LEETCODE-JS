// 1281. Subtract the Product and Sum of Digits of an Integer
// Given an integer number n, return the difference between the product of its
//  digits and the sum of its digits.
// Example 1:
// Input: n = 234
// Output: 15 
// Explanation: 
// Product of digits = 2 * 3 * 4 = 24 
// Sum of digits = 2 + 3 + 4 = 9 
// Result = 24 - 9 = 15


var subtractProductAndSum = function(n) {
    let product =1;
    let sum=0;
    let newArray=n.toString().split("").map((num)=>Number(num));
    for(let val of newArray){
        product*=val;
        sum+=val;
    }
    return product-sum;
}; 