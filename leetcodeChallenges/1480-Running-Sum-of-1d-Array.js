/**
 * @param {number[]} nums
 * @return {number[]}
 */
var runningSum = function (nums) {
  let newArr = [];
  for (let i = 0; i < nums.length; i++) {
    if (i !== 0) {
      let cont = 0;
      for (j = i; j >= 0; j--) {
        cont += nums[j];
      }
      newArr.push(cont);
    } else {
      newArr.push(nums[i]);
    }
  }
  return newArr;
};

runningSum([3, 1, 2, 10, 1]);
runningSum([3, 4, 6, 16, 17]);
runningSum([3, 4, 6, 16, 17]);
