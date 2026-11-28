export function fibonacci(pos) {
    const fib = [0, 1]

    for (let x = 2; x <= pos; x++) {
        fib[x] = fib[x - 1] + fib[x - 2]
    }
    return fib[pos]
}