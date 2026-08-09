function twoSumIndices(nums, target) {
    let left = 0, right = nums.length-1;

    for(let i=0; i< nums.length; i++) {
        const total = nums[left] + nums[right];

        if(total === target) {
            return [left+1, right+1];
        } else if(total > target){
            right--;
        } else {
            left++;
        }
    }
    return [-1, -1];
}

function twoSumIndices1(nums, target) {
    const map = new Map();

    for(let i=0; i< nums; i++) {
        const complement = target - nums[i];
        if(map.get(complement)) {
            return [map.get(complement), i]
        }

        map.set(nums[i], i);
    }

    return [];
}