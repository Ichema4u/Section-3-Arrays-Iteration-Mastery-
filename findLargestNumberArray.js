//Find Largest Number in an Array

// Using the Loop Comparison

function findLargest(arr) {
  let largest = arr[0];
  for (let num of arr) {
    if (num > largest) largest = num;
  }
  return largest;
}

//This is Clear logic. We start by assuming the first element is the largest, then we loop through the array and compare each number to our current largest. If we find a number that is greater, we update our largest variable. Finally, we return the largest number found in the array.

//  Alternative 1: Using the Math.max + Spread

function findLargest(arr) {
  return Math.max(...arr);
}

// This is a more concise way to find the largest number in an array. The spread operator (...) allows us to pass all elements of the array as individual arguments to the Math.max function, which then returns the largest number. This method is very clean and short, making it a great choice for this problem.

// Alternative 2: Using the reduce method

function findLargest(arr) {
  return arr.reduce((max, num) => (num > max ? num : max), arr[0]);
}

// The reduce method is a powerful array method that can be used to find the largest number in an array. We start with the first element as the initial maximum value, and then we compare each number in the array to the current maximum. If we find a number that is greater, we update our maximum value. Finally, we return the largest number found in the array. This method is also concise and leverages functional programming concepts. It is scalable & memory efficient.

// Alternative 3: Using the "Sort and Pop" Method

function findLargest(arr) {
  const sorted = [...arr].sort((a, b) => a - b);
  return sorted[sorted.length - 1];
}

//Line-by-Line Explanation:
//In the "const sorted = [...arr]" statement, We use the spread operator to create a shallow copy. We do this because .sort() modifies the original array, and we usually want to keep our input data unchanged.

// This ".sort((a, b) => a - b)" statement is the compare function. Without it, .sort() treats numbers like strings (e.g., "10" would come before "2"). This ensures a true numerical sort.

//In the "return sorted[sorted.length - 1]" statement, We access the element at the last index of the array. Since arrays are zero-indexed, the last element is at index length - 1, which is the largest number after sorting.

//Why use this?
//for Simplicity: It’s a very logical way to think about the problem: "Line them up in order and pick the last one."

// for Utility: If you also needed the "Top 3" largest numbers, this method already has the data ready for you.

//This method reorders the array from smallest to largest. Once the array is sorted, the very last element is guaranteed to be the largest. However, it’s important to note that this method is less efficient than the previous methods because sorting an array typically has a time complexity of O(n log n), while the loop and reduce methods have a time complexity of O(n). Therefore, while this method is straightforward and easy to understand, it may not be the best choice for large arrays.

// Alternative 4: Using the "forEach" Method

function findLargest(arr) {
  let largest = arr[0];
  arr.forEach((num) => {
    if (num > largest) largest = num;
  });
  return largest;
}

//Line-by-Line Explanation:
//In the "let largest = arr[0]" statement, We initialize a variable called largest with the value of the first element in the array. This serves as our starting point for comparison.

//In the "arr.forEach(num => { ... })" statement, We use the forEach method to iterate through each number in the array. The forEach method takes a callback function that is executed for each element in the array. In this case, we compare each number (num) to our current largest value. If we find a number that is greater than the current largest, we update the largest variable with that number.

//In the "return largest" statement, After iterating through the entire array, we return the largest number found. This will be the maximum value in the array.

//Why use this?
//for Clarity: The forEach method provides a clear and straightforward way to iterate through the array, making it easy to understand the logic of finding the largest number.

// for Utility: If you also needed to perform additional operations on each number (e.g., logging, counting occurrences), the forEach method allows you to easily include that logic within the same iteration.

// This method is similar to the loop comparison method, but it uses the forEach method to iterate through the array. We start by assuming the first element is the largest, then we use forEach to compare each number to our current largest. If we find a number that is greater, we update our largest variable. Finally, we return the largest number found in the array. This method is also clear and easy to understand, and it leverages the built-in forEach method for iteration.

//Alternative 5: Using the The Recursive Approach

function findLargest(arr) {
  if (arr.length === 1) return arr[0];
  const subMax = findLargest(arr.slice(1));
  return arr[0] > subMax ? arr[0] : subMax;
}

//Line-by-Line Explanation:
//This "if (arr.length === 1) return arr[0];" statement is The Base Case. If the array only has one number, that number is obviously the largest.

// This "arr.slice(1)" statement creates a smaller version of the array, removing the first element.

//In the "findLargest(arr.slice(1))" statement, The function calls itself over and over with smaller arrays until it hits the base case.

//In the "return arr[0] > subMax ? arr[0] : subMax;" statement, The function compares the first number in the current array to the maximum value found in the smaller array. If the first number is larger, it returns that number; otherwise, it returns the subMax value.

//Why use this?
//Algorithmic Thinking: It’s a classic "Divide and Conquer" approach often used in computer science theory and interviews.

//No State: It doesn't rely on a let variable that updates over time; it relies on the "Call Stack" to keep track of the values.

//Recursion solves the problem by repeatedly comparing the first number to the largest number found in the rest of the array.

//This method is elegant and demonstrates a fundamental programming technique, but it can be less efficient than the iterative methods due to the overhead of multiple function calls and the creation of new arrays with slice. It has a time complexity of O(n) but a space complexity of O(n) due to the call stack and array slicing.

// Alternative 6: Using the "Math.max" with "apply" Method

function findLargest(arr) {
  return Math.max.apply(null, arr);
}

//Line-by-Line Explanation:
//The "Math.max" statement is The built-in function we want to use.

// The ".apply(null, arr)" statement - apply method takes two arguments: the "this" context (which we don't need, so we pass null) and the array of data we want to "apply" to the function. In this case, we are effectively passing each element of the array as an individual argument to Math.max, allowing it to compute the maximum value from the array.

//Why use this?
//Compatibility: If you are working on an extremely old system (like IE10) that doesn't support the spread operator, this is your only way to use Math.max with an array.

//Performance: On some older JavaScript engines, apply can be slightly faster than the spread operator for medium-sized arrays.

//Before the spread operator (...) was added to JavaScript in 2015, developers used .apply() to pass an array into a function that expects individual arguments. In this case, we want to find the maximum number in an array, and Math.max expects individual numbers as arguments. By using .apply(), we can effectively "spread" the array into individual arguments for Math.max.

//All of these methods will correctly find the largest number in an array, and the choice between them can depend on factors such as readability, performance, and personal preference. The loop comparison and reduce methods are generally more efficient for large arrays, while the sort method is more straightforward but less efficient. The forEach method is similar to the loop comparison but uses a different iteration style, and the recursive approach is elegant but can be less efficient due to function call overhead.
