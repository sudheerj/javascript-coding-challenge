function throttle(func, wait) {
    let isThrottled = false;

    return function(...args) {
        if (isThrottled) {
            return;
        }   
        isThrottled = true;
        setTimeout(() => {
            isThrottled = false;
        }, wait);
        func.apply(this, args);

    };
}   


let counter = 0;
function increment() {
    counter++;

    console.log(counter);

}