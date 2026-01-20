// let nums = [3,2,2,3];
// let val = 3;

function deletes(nums,val){
    let index=0;
   for(let i=0;i<nums.length;i++){
    if(nums[i]!==val){
        nums[index]=nums[i];
        index++
        
    }
   

   } 
   console.log(index);

return index;

};
deletes([3,2,2,3],3)

