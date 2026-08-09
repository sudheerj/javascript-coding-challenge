function containsDuplicates1(arr) {
    const set = new Set();

    for(const ele of arr) {
        if(set.has(ele)) {
            return true;
        }
        set.add(ele);
    }

    return false;
}

function containsDuplicates2(arr) {
    const seen = {};

    for(const ele of arr) {
        if(seen[ele]) {
            return true;
        }
        seen[ele] = true;
    }

    return false;
}

function containsDuplicates3(arr) {
    return new Set(arr).size !==  arr.length;
}

function containsDuplicates4(arr) {
    return arr.some((ele, i) => arr.indexOf(ele) !== i);
}

function containsDuplicates5(arr) {
    arr.sort((a, b) => a-b);
    for(let i=1; i<arr.length; i++) {
        if(arr[i-1] === arr[i]) return true;
    }

    return false;
}

function containsDuplicates6(arr) {
    for(let i=0; i<arr.length-1; i++) {
        for(let j=i+1; j<arr.length;j++) {
            if(arr[i] === arr[j]) return true;
        }
    }

    return false;
}
