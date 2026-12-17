function assignGrades(arr:number[]) {
    let bestScore = Math.max(...arr);

    for (let i = 0; i < arr.length; i++) {
        let grade;

        if (arr[i]! >= bestScore - 10) {
            grade = "A";
        }
        else if (arr[i]! >= bestScore - 20) {
            grade = "B";
        }
        else if (arr[i]! >= bestScore - 30) {
            grade = "C";
        }
        else if (arr[i]! >= bestScore - 40) {
            grade = "D";
        }
        else {
            grade = "F";
        }

        console.log(
            `Student ${i + 1} score is ${arr[i]!} and grade is ${grade}`
        );
    }
}

assignGrades([40, 55, 70, 58]);