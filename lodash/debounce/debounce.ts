function debounce<T extends (...args: any[]) => void>(
    func: T,
    wait = 0
) {
    let timeoutId : ReturnType<typeof setTimeout> | null = null;

    return function(this: ThisParameterType<T>, ...args: Parameters<T>) {
        clearTimeout(timeoutId ?? undefined);

        timeoutId = setTimeout(
            () => {
                timeoutId = null;
                func.apply(this, args);
            }, wait)
    }
}

let counter = 0;
function increment(): void {
    counter++;
    console.log(counter);
}

const debouncedCounter = debounce(increment, 100);
setTimeout(() => debouncedCounter(), 50);
setTimeout(() => debouncedCounter(), 100);
setTimeout(() => debouncedCounter(), 200);
setTimeout(() => debouncedCounter(), 300);