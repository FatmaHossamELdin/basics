function getDistinctNumbers(arr:number[]) {
    let distinctArr:number[] = [];

    for (let i = 0; i < arr.length; i++) {
        if (!distinctArr.includes(arr[i]!)) {
            distinctArr.push(arr[i]!);
        }
    }

    for (let i = 0; i < distinctArr.length; i++) {
        let existTimes=0;

        for (let j = 0; j < arr.length; j++)
        {
            if(arr[j]===distinctArr[i])
            {
                existTimes++;
            }
        }
        console.log(`${distinctArr[i]}->${existTimes}`);
    }
}

getDistinctNumbers([1, 2, 3,1,3,6]);