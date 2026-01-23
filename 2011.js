// 2011. Final Value of Variable After Performing Operations
// There is a programming language with only four operations and one variable X:
// ++X and X++ increments the value of the variable X by 1.
// --X and X-- decrements the value of the variable X by 1.
// Initially, the value of X is 0.
// Given an array of strings operations containing a list of operations, return the
//  final value of X after performing all the operations.
// Example 1:
// Input: operations = ["--X","X++","X++"]
// Output: 1

var finalValueAfterOperations = function(operations) {
    let sum=0;
for(let i=0;i<operations.length;i++){
    let X=0;
    if(operations[i]=="X++"||operations[i]=="++X"){
       X+=1;
       sum+=X;
    }else if(operations[i]=="X--"||operations[i]=="--X"){
        X-=1;
     sum+=X;
    }
    }
    return sum;
};