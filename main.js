var maxSubArray = function (nums) {
  let maxSum = nums[0];
  let currentSum = 0;

  for (let i = 0; i < nums.length; i++) {
    // Determine if the current element is greater than the current element + the running sum
    // If the running sum is negative, it's better to start a new subarray from the current element
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    
    // Update the overall maximum sum.
    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum;
};

const res = maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]);

console.log(res);