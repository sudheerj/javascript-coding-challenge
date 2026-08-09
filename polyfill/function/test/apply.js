Function.prototype.myApply1 = function (thisArg, args=[]) {
    if(typeof this !== 'function') {
        throw new TypeError("Apply must be called on function");
    }

    thisArg = (thisArg === null || thisArg === undefined) ? globalThis : Object(thisArg);

    const uniqueId = Symbol('fn');
    thisArg[uniqueId] = this;

    let result;
    try {
        result = thisArg[uniqueId](...args);
    } finally {
        delete thisArg[uniqueId];
    }

    return result;
}

const person = {
    firstName: "Sudheer",
    lastName: "jonna"
}

function greet(age=30) {
    return this.firstName + this.lastName + ' is ' + age + ' years old';
}

console.log(greet.myApply1(person, [38]));