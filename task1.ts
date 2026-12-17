function getMin(numbers: number[]){
    let min = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i]! < min!) {
            min = numbers[i];
        }
    }

    return min;
}

console.log(getMin([8, 0, 1,5]));