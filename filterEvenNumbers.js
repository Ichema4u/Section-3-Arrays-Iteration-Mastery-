//Filter Even Numbers

// Using the for...of Loop

function filterEven(arr) {
  let result = [];
  for (let num of arr) {
    if (num % 2 === 0) result.push(num);
  }
  return result;
}

//for example
console.log(filterEven([1, 2, 3, 4, 5, 6])); // Output: [2, 4, 6]

//line by line explanation

//1. We define a function named filterEven that takes an array (arr) as an argument.

//2. We initialize an empty array called result to store the even numbers we find by the expression "let result = [];".

//3. We use a for...of loop "for (let num of arr) {....}" expression to iterate through each number (num) in the input array (arr).

//4. Inside the loop "if (num % 2 === 0)", we check if the current number (num) is even by using the modulus operator (%). If num % 2 equals 0, it means num is even.

//5. If the condition is true, we push "result.push(num);" the even number (num) into the result array.

//6. After the loop has finished iterating through all numbers in the input array, we return the result array i.e., "return result;", which now contains only the even numbers.

//Why use this method?
//1. Simplicity: The for...of loop provides a straightforward and easy-to-read syntax for iterating through arrays, making it beginner-friendly.
//2. Clarity: The code clearly indicates that we are iterating through each number in the array, which can be more intuitive for those new to programming.
//3. Compatibility: The for...of loop is widely supported in modern JavaScript environments, making it a reliable choice for filtering even numbers from an array.

//Alternative 1: Using the filter() Method

function filterEven(arr) {
  return arr.filter((num) => num % 2 === 0);
}

//for example
console.log(filterEven([1, 2, 3, 4, 5, 6])); // Output: [2, 4, 6]

//line by line explanation

//1. We define a function named "filterEven" that takes an array (arr) as an argument.

//2. We return the result of calling the filter() method on the input array (arr). The filter() method creates a new array with all elements that pass the test implemented by the provided function.

//3. The provided function is an arrow function "num => num % 2 === 0" that takes each number (num) from the array and checks if it is even by using the modulus operator (%). If num % 2 equals 0, it means num is even, and the filter() method will include it in the resulting array.

//4. The final output is an array containing only the even numbers from the input array.

//Why use this method?
//1. Conciseness: The filter() method allows us to achieve the same result in a more concise and elegant way compared to using a for...of loop.
//2. Functional Programming: Using filter() promotes a functional programming style, which can lead to cleaner and more maintainable code.
//3. Built-in Method: The filter() method is a built-in array method in JavaScript, making it a standard and widely recognized approach for filtering elements from an array.

//Alternative 2: Using a Traditional for Loop

function filterEven(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      result.push(arr[i]);
    }
  }
  return result;
}

//for example
console.log(filterEven([1, 2, 3, 4, 5, 6])); // Output: [2, 4, 6]

//line by line explanation
//1. We define a function named "filterEven" that takes an array (arr) as an argument.

//2. We initialize an empty array called "result" to store the even numbers we find by the expression "let result = [];".

//3. We use a traditional for loop "for (let i = 0; i < arr.length; i++) {....}" to iterate through each index (i) of the input array (arr).

//4. Inside the loop, we check if the current element at index i (arr[i]) is even by using the modulus operator (%). If arr[i] % 2 equals 0, it means arr[i] is even.

//5. If the condition is true, we push "result.push(arr[i]);" the even number (arr[i]) into the result array.

//6. After the loop has finished iterating through all indices of the input array, we return the result array i.e., "return result;", which now contains only the even numbers.

//Why use this method?
//1. Familiarity: The traditional for loop is a fundamental programming construct that many developers are familiar with, making it a straightforward choice for filtering even numbers.
//2. Control: Using a traditional for loop gives you more control over the iteration process, allowing you to easily access both the index and the value of each element in the array.
//3. Compatibility: The traditional for loop is supported in all JavaScript environments, making it a reliable choice for filtering even numbers from an array, especially in older browsers or environments that do not support newer JavaScript features.

//Alternative 3: Using the Reduce method

function filterEven(arr) {
  return arr.reduce((acc, num) => {
    if (num % 2 === 0) acc.push(num);
    return acc;
  }, []);
}

//for example
console.log(filterEven([1, 2, 3, 4, 5, 6])); // Output: [2, 4, 6]

//line by line explanation
//1. We define a function named "filterEven" that takes an array (arr) as an argument.

//2. We return the result of calling the reduce() method on the input array (arr). The reduce() method executes a reducer function on each element of the array, resulting in a single output value.

//3. The reducer function is an arrow function "(acc, num) => {....}" that takes an accumulator (acc) and the current number (num) from the array.

//4. Inside the reducer function, we check if the current number (num) is even by using the modulus operator (%). If num % 2 equals 0, it means num is even, and we push it into the accumulator array (acc) using "acc.push(num);"

//5. We return the accumulator (acc) at the end of each iteration to ensure that it accumulates the even numbers correctly.

//6. The second argument to reduce() is an empty array "[]", which serves as the initial value for the accumulator (acc). This means that if the input array is empty, reduce() will return an empty array.

//Why use this method?
//1. Versatility: The reduce() method is a powerful tool that can be used for a wide range of array transformations, including filtering, mapping, and reducing to a single value.
//2. Performance: In some cases, using reduce() can be more efficient than other methods, especially when you need to perform multiple operations on the array in a single pass.
//3. Functional Programming: Using reduce() promotes a functional programming style, which can lead to cleaner and more maintainable code by avoiding side effects and mutable state.
//4. Functional flexibility: The reduce() method allows for more complex transformations and can be used to accumulate results in various ways, making it a powerful tool for filtering and processing arrays.

//Alternative 4: Using the Bitwise AND Approach

function filterEven(arr) {
  return arr.filter((num) => !(num & 1));
}

//for example
console.log(filterEven([1, 2, 3, 4, 5, 6])); // Output: [2, 4, 6]

//Line-by-Line Explanation:
//1. We define a function named "filterEven" that takes an array (arr) as an argument.

//2. We return the result of calling the filter() method on the input array (arr). The filter() method creates a new array with all elements that pass the test implemented by the provided function.

//3. The provided function is an arrow function "num => !(num & 1)" that takes each number (num) from the array and checks if it is even using a bitwise operation. From the "!(...)" expression, we use the Logical NOT to turn the 0 (even) into true so the filter method knows to keep it.

//4. The expression "num & 1" performs a bitwise AND operation between the number (num) and 1. This checks the least significant bit of the number. If the result is 0, it means the number is even; if the result is 1, it means the number is odd.

//5. The final output is an array containing only the even numbers from the input array.

// Why use this?
//for Performance: In low-level programming or extremely high-performance loops, num & 1 is faster than num % 2 because it looks directly at the binary bits.

//for Logic: Every odd number in binary ends with 1. By "ANDing" it with 1, we get 1 for odd and 0 for even. The ! (not) operator then flips that 0 to true for even numbers.

//Instead of using the modulus operator (%), we can use bitwise operators. Computers process bitwise logic faster than division or modulus.

//Overall, while the bitwise AND approach can be more efficient in certain contexts, it may be less readable for those who are not familiar with bitwise operations. Therefore, it's important to consider the trade-off between performance and readability when choosing this method for filtering even numbers from an array.

//Alternative 5: Using the Recursive Filtering

function filterEven(arr) {
  if (arr.length === 0) return [];

  const rest = filterEven(arr.slice(1));
  return arr[0] % 2 === 0 ? [arr[0], ...rest] : rest;
}

//for example
console.log(filterEven([1, 2, 3, 4, 5, 6])); // Output: [2, 4, 6]

//line by line explanation
//1. We define a function named "filterEven" that takes an array (arr) as an argument.

//2. We check if the input array (arr) is empty by using the condition "if (arr.length === 0)". If the array is empty, we return an empty array "[]", which serves as the base case for our recursive function.

//3. We create a variable called "rest" that holds the result of recursively calling filterEven on the rest of the array (arr.slice(1)). The slice(1) method creates a new array that excludes the first element of the original array, allowing us to process the remaining elements in subsequent recursive calls.

//4. We check if the first element of the array (arr[0]) is even by using the modulus operator (%). If arr[0] % 2 equals 0, it means arr[0] is even, and we return a new array that includes arr[0] followed by the rest of the filtered array using the spread operator (...rest). If arr[0] is not even, we simply return the rest of the filtered array without including arr[0].

//5. The final output is an array containing only the even numbers from the input array, built up through the recursive calls.

//Why use this?
//Immutability: It avoids creating "temporary" result variables or pushing to arrays.

//Functional Elegance: This is how languages like Haskell or Erlang handle filtering.

//This approach breaks the array down into the first element and the "rest" of the array, building the result as the functions return. However, it can be less efficient than iterative methods due to the overhead of multiple function calls and array slicing, especially for large arrays. It's more of a demonstration of a functional programming style rather than a practical solution for filtering even numbers in JavaScript.

//Alternative 6: Using the In-Place "Splice" (Memory Optimized)

function filterEven(arr) {
  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] % 2 !== 0) {
      arr.splice(i, 1);
    }
  }
  return arr;
}

//for example
console.log(filterEven([1, 2, 3, 4, 5, 6])); // Output: [2, 4, 6]

//line by line explanation
//1. We define a function named "filterEven" that takes an array (arr) as an argument.

//2. We use a for loop to iterate through the array in reverse order, starting from the last index (arr.length - 1) down to 0. This is done to avoid issues with index shifting when we remove elements from the array.

//3. Inside the loop, we check if the current element (arr[i]) is odd by using the modulus operator (%). If arr[i] % 2 is not equal to 0, it means arr[i] is odd.

//4. If the condition is true, we use the splice() method to remove the odd number from the array. The splice(i, 1) call removes one element at index i.
//5. After the loop has finished iterating through all elements of the array, we return the modified array (arr), which now contains only the even numbers.

//Why use this?
//Space Complexity: It uses O(1) extra space because it doesn't create a result array.

//Efficiency: By looping backwards, we avoid the index-shifting problem that happens when you remove an item from the start of an array.

//If you are working with a massive array and cannot afford to create a second "result" array, you can remove the odd numbers directly from the original.
// However, this method modifies the input array, which may not be desirable in all cases.
// It's important to consider whether mutating the original array is acceptable for your use case before using this approach.

//Overall, the in-place "splice" method can be more memory efficient, but it may lead to side effects by modifying the original array. It's essential to weigh the benefits of reduced memory usage against the potential drawbacks of mutating the input data when choosing this method for filtering even numbers from an array.

//In conclusion, there are multiple ways to filter even numbers from an array in JavaScript, each with its own advantages and trade-offs. The choice of method depends on factors such as readability, performance, and whether you want to mutate the original array or not. It's important to consider these factors when selecting the most appropriate approach for your specific use case.
