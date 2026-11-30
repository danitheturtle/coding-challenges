// start with small cursor size (1)
// loop through array checking each subarray of cursor size
// array needs hashed before it can be a key in a set
// if subarray doesn't exist in set, add it
// if subarray does exist in set, increment counter
// at end of loop, if there's an entry in the set with one appearance, return that entry
// else, increment cursor size

const test = (testMsg, testFn, expectedResult) => {
    const testResult = testFn()
    if (testResult === expectedResult) {
        console.log("Success: " + testMsg)
    } else {
        console.error("Error: " + testMsg + ": got " + testResult + ", expected " + expectedResult)
    }
}

const smallestUniqueSubArrayLength = (numArray) => {
    let subArrays = {}
    let cursorSize = 1
    while (cursorSize <= numArray.length) {
        for (let i=0; i<numArray.length-cursorSize+1; i++) {
            let nextSubArr = numArray.slice(i, i+cursorSize)
            console.dir(nextSubArr)
            let nextKey = nextSubArr.join(',')
            if (subArrays[nextKey] != undefined) {
                subArrays[nextKey]++
            } else {
                subArrays[nextKey] = 1
            }
        }
        let uniqueSubArrEntry = Object.entries(subArrays).find(([_,appearances]) => appearances == 1)
        let uniqueSubArr = uniqueSubArrEntry == undefined ? uniqueSubArrEntry : uniqueSubArrEntry[0].split(',')
        if (uniqueSubArr != undefined) {
            console.log(uniqueSubArr)
            return uniqueSubArr.length
        }
        cursorSize++
    }
    return numArray.length
}

test("[3,3,3] should return 3", () => smallestUniqueSubArrayLength([3,3,3]), 3)

test("[2,1,2,3,3] should return 1", () => smallestUniqueSubArrayLength([2,1,2,3,3]), 1)

test("[1,1,2,2,1] should return 1", () => smallestUniqueSubArrayLength([1,1,2,2,1]), 2)