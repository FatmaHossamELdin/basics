function getDistinctNumbers(arr:number[]) {
    let distinctArr:number[] = [];

    for (let i = 0; i < arr.length; i++) {
        if (!distinctArr.includes(arr[i]!)) {
            distinctArr.push(arr[i]!);
        }
    }

    console.log("The number of distinct numbers is " + distinctArr.length);

    console.log("The distinct numbers are: " + distinctArr.join(" "));
}

getDistinctNumbers([1, 2, 3, 2, 1, 6, 3, 4, 5, 2]);