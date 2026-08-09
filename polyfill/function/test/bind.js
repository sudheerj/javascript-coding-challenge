Function.prototype.myBind1 = function (thisArg, ...args) {
    if(typeof this !== 'function') {
        throw new TypeError("Bind must be called on a function");
    }

    originalFunc = this;

    function boundFunc(...innerArgs) {
        if(this instanceof boundFunc) {
            return new originalFunc(...args,...innerArgs)
        }

        thisArg = (thisArg === null || thisArg === undefined) ? globalThis : Object(thisArg);
        const uniqueId = Symbol('fn');
        thisArg[uniqueId] = originalFunc;

        let result;
        try {
            result = thisArg[uniqueId](...args, ...innerArgs);
        } finally {
            delete thisArg[uniqueId];
        }

    }

    if(originalFunc.prototype) {
        boundFunc.prototype = Object.create(originalFunc.prototype);
        boundFunc.prototype.constructor = boundFunc;
    }

    return boundFunc;
}

function fullName(greeting) {
    console.log(`${greeting}, I'm ${this.firstName} ${this.lastName}`);
}

const person1 = {
    firstName: 'Sudheer',
    lastName: 'Jonna'
};


const boundFullName1 = fullName.myBind1(person1, "Hello");

boundFullName1();