//1480. Running Sum of 1d Array


var runningSum = function(nums) {
    let result=[];
    for(let i=0;i<nums.length;i++){
        let sum=0;
        let j=0;
        while(j<=i){
            sum+=nums[j];
            j++;
        }
            customPush(result,sum);

    }
        return result;

    function customPush(arr,ele){
     arr[arr.length]=ele;
    }
}