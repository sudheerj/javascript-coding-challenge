declare global {
    interface Array<T> {
        myTReduce(
            callbackFn: (
                accumulator: T,
                currentValue: T,
                index: number,
                array: T[]
            ) => T,
            initialValue?: T
        ): T;
        myTReduce<U>(
            callbackFn: (
                accumulator: U,
                currentValue: T,
                index: number,
                array: T[]
            ) => U,
            initialValue?: U
        ): U;
    }
}

Array.prototype.myTReduce = function<T, U>(
    this: T[],
    callbackFn: (accumulator: U, currentValue: T, index: number, array: T[]) => U,
    initialValue?: U
) : U {
    if(typeof callbackFn !== 'function') {
        throw new TypeError(`${callbackFn} must be a function`);
    }

    const hasInitialValue = arguments.length >= 2;

    if(!hasInitialValue && this.length ==0) {
        throw new TypeError("Reduce of empty array with no initial value");
    }

    let accumulator : U;
    let startIndex;

    if(hasInitialValue) {
        accumulator = initialValue as U;
        startIndex = 0;
    } else {
        accumulator = this[0] as unknown as U;
        startIndex = 1;
    }

    for(let i=startIndex; i<this.length; i++) {
        if(Object.hasOwn(this, i)) {
            accumulator = callbackFn(accumulator, this[i], i, this);
        }
    }

    return accumulator;
}

export {}

// 1. Sum all numbers (no initial value)
console.log([1, 2, 3, 4].myTReduce((acc, val) => acc + val));
// Expected: 10

// 2. Product with initial value
console.log([2, 3, 4].myTReduce((acc, val) => acc * val, 2));
// Expected: 48

// 3. Concatenate strings
console.log(['a', 'b', 'c'].myTReduce((acc, val) => acc + val));
// Expected: 'abc'

// 4. Use of index (sum of values at even indices)
console.log([10, 20, 30, 40].myTReduce((acc, val, idx) => idx % 2 === 0 ? acc + val : acc, 0));
// Expected: 40

// 5. Empty array with initial value
console.log([].myTReduce((acc, val) => acc + val, 100));
// Expected: 100