//Sum of Numbers in an Array

// Using For Loop (Classic)

function sumArray(arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total;
}

//This method is straightforward and easy to understand, making it ideal for beginners. It gives you full control over the iteration process, allowing you to easily debug and track the summation step by step.
// However, it can be more verbose compared to other methods, especially for larger arrays, and may require more lines of code to achieve the same result.

// Alternative 1: Using For...of Loop (Modern)

function sumArray(arr) {
  let total = 0;
  for (let num of arr) {
    total += num;
  }
  return total;
}

// This method is more concise and easier to read, especially for those familiar with modern JavaScript syntax. It abstracts away the index management, allowing you to focus on the values directly. Cleaner syntax and Less error-prone than index loops.
// However, it may not be as performant as a traditional for loop in certain cases, especially with very large arrays, due to the overhead of the iterator protocol. Additionally, it may not be supported in older environments without transpilation.

// Alternative 2: Using Reduce (Functional Style)

function sumArray(arr) {
  return arr.reduce((acc, curr) => acc + curr, 0);
}

// This method is the most concise and leverages functional programming principles, making it a popular choice among modern JavaScript developers. It allows you to perform the summation in a single line of code, improving readability and maintainability.
// However, it may be less intuitive for beginners who are not familiar with the reduce method or functional programming concepts. It can also be less performant than a traditional for loop for very large arrays due to the overhead of function calls and the reduce method itself.

//Alternative 3: Using forEach()

function sumArray(arr) {
  let sum = 0;
  arr.forEach((num) => (sum += num)); //This can also be rewritten as arr.forEach(function(num) { sum += num; }); or even arr.forEach(num => { sum += num; });
  return sum;
}

//Line-by-Line Explanation:
// The "let sum = 0;" statement initializes our starting point.

//Here in the "arr.forEach(num => sum += num)" statement, This method calls the provided arrow function once for every item in the array and adds the current number to our running total.

//Why use this?
//Simple Syntax: It’s more concise than a for loop but avoids the complexity of the accumulator in reduce.

//Readability: It clearly states "for each number in this array, do this."

//The forEach method is a middle ground between a for loop and reduce. It is very common in older codebases and for developers who prefer a more "procedural" style.

// This method is also concise and easy to read, especially for those familiar with modern JavaScript syntax. It allows you to iterate over the array and perform the summation in a clear and straightforward manner.
// However, it may not be as performant as a traditional for loop in certain cases, especially with very large arrays, due to the overhead of function calls and the forEach method itself. Additionally, it may not be supported in older environments without transpilation.

//Alternative 4: The Recursive Approach

function sumArray(arr) {
  if (arr.length === 0) return 0;
  return arr[0] + sumArray(arr.slice(1));
}

//Line-by-Line Explanation:
//The "if (arr.length === 0) return 0;" statement is The Base Case. If the array is empty, the sum is obviously 0. This stops the function from calling itself forever.

// This "arr.slice(1)" statement creates a new array containing everything except the first number.

//In the "return arr[0] + sumArray(...)" statement, it takes the first number and adds it to the result of the sumArray function being called again on the rest of the numbers.

//Why use this?
//for Academic Interest: It is a classic computer science concept that helps you understand how the Call Stack works.

//for Immutability: It doesn't use a total variable that changes over time; it simply calculates the result through a series of function returns.

//Recursion solves the problem by breaking the array down into smaller and smaller pieces until there is nothing left to add. it's a different way of thinking about the problem compared to iterative approaches, and it can be elegant and concise. However, it may not be the most efficient method for large arrays due to potential stack overflow issues and increased function call overhead.

//Alternative 5: Using the eval + join Trick (The "Shortest" Way)

function sumArray(arr) {
  return eval(arr.join("+")) || 0;
}

//Line-by-Line Explanation:
//The "arr.join('+')" statement, Converts an array like [1, 2, 3] into a string "1+2+3".

//In the "eval(...)" statement, The "evaluate" function takes a string and treats it like actual JavaScript code, performing the addition.

//The "|| 0" statement is A safety check; if the array is empty, eval might return undefined, so we default to 0.

//Why use this?
//for Extreme Brevity: It is the shortest way to write the logic in vanilla JavaScript.

//to be Conceptual: It shows how you can manipulate types (Array to String to Expression).

//This is a "clever" trick that turns the array into a math equation string and then tells JavaScript to solve it.
// Note: Use this only for fun or simple scripts; it is generally discouraged in professional production code for security reasons.
// The eval function can execute arbitrary code if the input is not controlled, which can lead to security vulnerabilities.
// Additionally, it may not perform well with large arrays due to the overhead of string manipulation and evaluation.

//In summary, there are multiple ways to sum numbers in an array in JavaScript, each with its own advantages and disadvantages. The choice of method depends on factors such as readability, performance, and the specific use case at hand.
