//Count How Many Times a Value Appears

// Using the Loop Counter

function countValue(arr, value) {
  let count = 0;
  for (let item of arr) {
    if (item === value) count++;
  }
  return count;
}

//example usage
console.log(countValue([1, 2, 3, 4, 5, 1, 2, 1], 1)); // Output: 3
console.log(countValue(["a", "b", "c", "a", "d"], "a")); // Output: 2

//line by line explanation
//1. We define a function called `countValue` that takes two parameters: `arr` (the array to search through) and `value` (the value we want to count).
//2. We initialize a variable `count` to 0, which will keep track of how many times the value appears in the array.
//3. We use a for...of loop to iterate through each item in the array `arr`.
//4. Inside the loop, we check if the current item is equal to the value we are counting. If it is, we increment the `count` variable by 1.
//5. After the loop has finished iterating through the array, we return the final count of how many times the value appeared in the array.

//Why use this approach?
// This approach is simple and easy to understand. It directly counts the occurrences of the specified value in a single pass through the array, making it efficient for this task, with a time complexity of O(n) where n is the length of the array.. It does not require any additional data structures or complex logic, which keeps the code clean and straightforward.
// Additionally, it works well for both primitive values (like numbers and strings) and can be easily modified to handle more complex data types if needed.It also allows us to easily count occurrences of any value in the array without needing additional data structures.

//lternative 1: Using the Filter Length

function countValue(arr, value) {
  return arr.filter((item) => item === value).length;
}

//example usage
console.log(countValue([1, 2, 3, 4, 5, 1, 2, 1], 1)); // Output: 3
console.log(countValue(["a", "b", "c", "a", "d"], "a")); // Output: 2
//line by line explanation
//1. We define a function called `countValue` that takes two parameters: `arr` (the array to search through) and `value` (the value we want to count).
//2. We use the `filter` method on the array `arr` to create a new array that contains only the items that are equal to the specified value.
//3. The `filter` method takes a callback function that checks if each item in the array is equal to the value we are counting. If it is, it includes that item in the new array.
//4. After filtering, we get an array of all occurrences of the specified value. We then return the length of this new array, which represents how many times the value appears in the original array.

//Why use this approach?
// This approach is concise and leverages the built-in `filter` method to create a new array of matching items, making it easy to read and understand. It abstracts away the counting logic into a single line, which can be more elegant for some developers. However, it may be less efficient than the loop counter approach for large arrays, as it creates an intermediate array that holds all occurrences of the value before counting them, resulting in a time complexity of O(n) for filtering and O(1) for getting the length, but with additional space complexity due to the new array.
// Both approaches are valid and can be used based on personal preference and the specific use case. The loop counter approach is more memory efficient, while the filter method can be more concise and easier to read for some developers.

//Alternative 2: Using the Reduce

function countValue(arr, value) {
  return arr.reduce((count, item) => (item === value ? count + 1 : count), 0);
}

//example usage
console.log(countValue([1, 2, 3, 4, 5, 1, 2, 1], 1)); // Output: 3
console.log(countValue(["a", "b", "c", "a", "d"], "a")); // Output: 2
//line by line explanation
//1. We define a function called `countValue` that takes two parameters: `arr` (the array to search through) and `value` (the value we want to count).
//2. We use the `reduce` method on the array `arr` to iterate through each item and accumulate a count of how many times the specified value appears.
//3. The `reduce` method takes a callback function that receives the accumulated count and the current item as arguments. It also takes an initial value of 0 for the count.
//4. Inside the callback function, we check if the current item is equal to the value we are counting. If it is, we return the count incremented by 1; otherwise, we return the count unchanged.
//5. After processing all items in the array, the `reduce` method returns the final count of how many times the value appeared in the array.

//Why use this approach?
// This approach is functional and leverages the `reduce` method to accumulate the count in a single pass through the array. It can be more elegant and expressive for those familiar with functional programming concepts. However, it may be less intuitive for developers who are not used to thinking in terms of reductions, and it can be less efficient than the loop counter approach due to the overhead of function calls in the reduce method. The time complexity is O(n) for iterating through the array, and it does not require additional space like the filter method, making it more memory efficient than that approach.
// Overall, this method is a good choice for those who prefer a functional programming style and want to write concise code, while the loop counter approach may be better for those who prioritize readability and performance.

//Alternative 3: Using Sorting Names Alphabetically (A-Z) and also to Reverse-Alphabetical (Z-A)

const names = ["Zoe", "Alice", "Bob", "Charlie"];

// Method A: Manual Comparison
names.sort((a, b) => (a < b ? -1 : 1));

// Method B: The "Pro" Way (Handles Accents/Cases)
names.sort((a, b) => a.localeCompare(b));

console.log(names); // ["Alice", "Bob", "Charlie", "Zoe"]

// To reverse the order, we can simply flip the comparison logic:
// Flip the comparison: check if 'a' is greater than 'b'
names.sort((a, b) => (a > b ? -1 : 1));

// Or with localeCompare: flip the order of arguments
names.sort((a, b) => b.localeCompare(a));

console.log(names); // ["Zoe", "Charlie", "Bob", "Alice"]

//line by line explanation

//1. We define an array of names called `names` that contains the strings "Zoe", "Alice", "Bob", and "Charlie".

//2. We use the `sort` method on the `names` array to sort the names in alphabetical order (A-Z) using a manual comparison function "(a, b) => (a < b ? -1 : 1)". The comparison function checks if `a` is less than `b` and returns -1 to indicate that `a` should come before `b`, otherwise it returns 1.

//3. We then use the `sort` method again with the `localeCompare` method "(a, b) => a.localeCompare(b)" to sort the names in a way that handles accents and case sensitivity correctly. The `localeCompare` method compares two strings and returns a number indicating their relative order.

//4. We log  the sorted array  to the console, by using the "console.log(names);" statement, which outputs the names in alphabetical order: ["Alice", "Bob", "Charlie", "Zoe"].

//5. To reverse the order, we flip the comparison logic "(a, b) => (a > b ? -1 : 1)" in our sorting function. In the manual comparison, we check if `a` is greater than `b` and return -1 to indicate that `a` should come before `b`, which effectively sorts the names in reverse alphabetical order (Z-A).

//6. We also flip the order of arguments in the `localeCompare` method "(a, b) => b.localeCompare(a)" to achieve the same reverse sorting effect.

//7. Finally, we log the sorted array again, which outputs the names in reverse alphabetical order: ["Zoe", "Charlie", "Bob", "Alice"].

//How the Logic Works
//When sorting strings, JavaScript looks at the character codes (numerical values assigned to letters).

//'A' has a lower numerical value than 'B'.

//Therefore, a < b returns true for "Alice" vs "Bob".

//Returning -1 tells the sort method to keep Alice in the lower (earlier) position.

//Why localeCompare is better:
//Case Sensitivity: It handles "apple" and "Apple" correctly based on language rules.

//Accents: It knows that "ä" comes after "a" in some languages, whereas standard < might get confused by the computer's character codes (ASCII/Unicode).

//The most common way to do this for a beginner is using an arrow function with a ternary operator or an if statement.

//To reverse the order, we simply flip the logic in our comparison function.

//Summary of Sorting Logic:
//Numbers (Smallest to Largest)	(a, b) => a - b
//Numbers (Largest to Smallest)	(a, b) => b - a
//Names (A-Z)	(a, b) => a.localeCompare(b)
//Names (Z-A)	(a, b) => b.localeCompare(a)

//Alternative 4: Using the "Frequency Map" (Counting Everything at Once)

function getValueCounts(arr) {
  const counts = {};
  for (let item of arr) {
    counts[item] = (counts[item] || 0) + 1;
  }
  return counts;
}

// Usage:
const result = getValueCounts([1, 2, 2, 3]);
// result is { "1": 1, "2": 2, "3": 1 }
console.log(result[1]); // Output: 1

//Line-by-Line Explanation:

//1. We define a function called `getValueCounts` that takes one parameter: `arr` (the array to analyze).

//2. We initialize an empty object called `counts` that will be used to store the count of each unique value in the array.i.e., The "const counts = {};" statement, Creates an empty object to store our tallies.

//3. We use a "for (let item of arr)" loop to iterate through each item in the array `arr`.

//4. Inside the loop, we update the count for the current item in the `counts` object. We use the expression `counts[item] = (counts[item] || 0) + 1;` to increment the count. If `counts[item]` is already defined, it will use that value; otherwise, it will default to 0 before adding 1. i.e., It says: "Get the current count for this item. If it doesn't exist yet (undefined), use 0. Then, add 1 to it."  This way, we are counting occurrences of each unique value in one pass through the array.

//5. After the loop has finished iterating through the array, we return the `counts` object with the "return counts;" expression, which now contains the count of each unique value in the array.  After processing the whole array, we return our frequency map, which shows how many times each unique value appears in the array.

//6. We can then access the count of any specific value by using its key in the `counts` object. For example, `result[1]` will give us the count of how many times the value `1` appears in the original array.

//Why use this?
//for Efficiency: If you need to check the count of multiple different numbers, you only loop through the array once. Looking up a value in an object is then nearly instant.

//for Data Insight: It gives you a bird's-eye view of your entire dataset.

//If you need to know how many times every value appears in an array (not just one specific value), this is the most professional and efficient way.

//Alternative 5: The "Split" Trick (String Hack)

function countValue(arr, value) {
  return arr.join(",").split(value).length - 1;
}

//example usage
console.log(countValue([1, 2, 3, 4, 5, 1, 2, 1], 1)); // Output: 3
console.log(countValue(["a", "b", "c", "a", "d"], "a")); // Output: 2

//line by line explanation

//1. We define a function called `countValue` that takes two parameters: `arr` (the array to search through) and `value` (the value we want to count).

//2. We use the `join` method to convert the array `arr` into a single string, with each element separated by a comma. This creates a string representation of the array. For example, "arr.join(',')" expression Converts the array [1, 2, 1] into a string "1,2,1". i.e.,if the array is [1, 2, 3], it becomes "1,2,3". This allows us to treat the array as a string for the next step of counting occurrences.

//3. We then use the `split` method on the resulting string, using the specified `value` as the delimiter.With the ".split(value)" expression, If the value is 1, it splits the string at every 1, creating an array: ["", ",2,", ""]. This breaks the string into an array of substrings, where each substring is a portion of the original string that was separated by the value we are counting.

//4. The length of the resulting array from the `split` method will be equal to the number of occurrences of the value plus one (because it creates one more piece than the number of delimiters). Therefore, we subtract 1 from the length to get the actual count of how many times the value appears in the original array. For example, if the value appears 3 times, the `split` method will create an array with 4 elements, so we subtract 1 to get the correct count of 3 occurrences. The expression ".length - 1" gives us the final count of how many times the specified value appears in the original array.
//Warning: This only works reliably with simple strings or numbers that don't overlap (e.g., counting "1" in [11, 1] might cause issues).

//5. Finally, we return this count as the result of the function.

//Why use this?
//Ultra-Concise: It is a single line of code.

//Visual Logic: It's like taking a piece of string, cutting it everywhere the value appears, and counting the pieces.

//This is a "code golf" style trick. It converts the array into a string and uses the target value as the "delimiter" to break the string apart. The number of pieces minus one gives you the count of how many times the value appears. It's a clever hack, but it can be less efficient and less clear than other methods, especially for larger arrays or more complex data types. Use it for fun or in very specific cases where performance is not a concern.

//Alternative 6: Using the Recursive Approach

function countValue(arr, value) {
  if (arr.length === 0) return 0;

  const match = arr[0] === value ? 1 : 0;
  return match + countValue(arr.slice(1), value);
}

//example usage
console.log(countValue([1, 2, 3, 4, 5, 1, 2, 1], 1)); // Output: 3
console.log(countValue(["a", "b", "c", "a", "d"], "a")); // Output: 2

//line by line explanation

//1. We define a function called `countValue` that takes two parameters: `arr` (the array to search through) and `value` (the value we want to count).

//2. We check if the array is empty using the condition `if (arr.length === 0)`. If it is empty, we return 0, as there are no elements to count.

//3. Here in the "const match = arr[0] === value ? 1 : 0;" expression, We check if the first element of the array `arr[0]` is equal to the specified `value`. If it is, we set `match` to 1; otherwise, we set it to 0. This variable will represent whether the current element contributes to our count.

//4. The "arr.slice(1)" expression Creates a new array with the remaining items. Then the "return match + countValue(...)" expression, Adds the result of the current item to the result of the rest of the array.

//5. We then return the sum of `match` and the result of a recursive call to `countValue` with the rest of the array (excluding the first element) using `arr.slice(1)`. This effectively counts the current element and then continues to count the occurrences in the remaining array until we reach the base case of an empty array.

//Why use this?
//Immutability: You aren't changing a count variable; you are building a result through a chain of additions.

//Interviews: Demonstrates a high level of comfort with the Call Stack.

//Recursion is great for academic understanding of how the computer processes data step-by-step without a formal loop. However, it can lead to stack overflow errors for large arrays and is generally less efficient than iterative approaches due to the overhead of multiple function calls. Use it for educational purposes or when you want to demonstrate a different way of thinking about the problem.

//In summary, there are multiple ways to count how many times a value appears in an array, each with its own advantages and disadvantages. The loop counter approach is straightforward and efficient for counting a single value, while the frequency map approach is more efficient for counting multiple values at once. The filter and reduce methods offer more concise code but may be less efficient for large arrays. The split trick is a clever hack but should be used with caution due to potential issues with certain data types. Finally, the recursive approach is elegant but can lead to performance issues for large arrays. Choose the method that best fits your specific use case and coding style preferences.
