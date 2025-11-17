let numArr = Array.from({ length: 1000 }, () => Math.floor(Math.random() * 101) - 50);

for (let start = 0; start < numArr.length - 1; start++) {
    let minIndex = start;

    for (let i = start + 1; i < numArr.length; i++) {
        if (numArr[i] < numArr[minIndex]) {
            minIndex = i; 
        }
    }

    if (minIndex !== start) {
        [numArr[start], numArr[minIndex]] = [numArr[minIndex], numArr[start]];
    }
}

console.log('sorted =>', numArr);