function getSecondSmallest(arr:number[]) {
    let numbers = [...new Set(arr)];

    numbers.sort((a, b) => a - b);

    return numbers[1];
}

console.log(getSecondSmallest([1, 9, 0, 5, 4, 2]));