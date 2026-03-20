function findMax(arr) {
    let max = arr[0];
    for (let num of arr) {
        if (num > max) {
            max = num;
        }
    }
    return max;
}

console.log(findMax([3, 7, 2, 9, 5])); // 9
console.log(findMax([1, 2, 3]));        // 3
