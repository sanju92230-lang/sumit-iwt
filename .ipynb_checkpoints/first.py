
def factorial(n):
    if n < 0:
        return "Invalid input"
    return 1 if n == 0 else n * factorial(n - 1)
print(factorial(5)) 


# Fibonacci sequence using list comprehension
def fibonacci(n):
    fib_seq = [0, 1]
    [fib_seq.append(fib_seq[-1] + fib_seq[-2]) for _ in range(2, n)]
    return fib_seq[:n]
print(fibonacci(10))