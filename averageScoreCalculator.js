//Average Score Calculator

// Using the Loop + Length

function average(arr) {
  let total = 0;
  for (let num of arr) total += num;
  return total / arr.length;
}

//This is Simple logic, we are just adding all the numbers in the array and then dividing it by the length of the array to get the average score.
// It is important to note that we are using the length of the array to get the number of elements in the array, which is necessary to calculate the average score.
// Also, we are using a for...of loop to iterate through the array and add each number to the total variable. Finally, we return the total divided by the length of the array to get the average score.

//Alternative 1: Using the Reduce Method

function average(arr) {
  const total = arr.reduce((sum, num) => sum + num, 0);
  return total / arr.length;
}

// This is a more concise way to calculate the average score using the reduce method. The reduce method takes a callback function that is executed on each element of the array, and it accumulates a single value (in this case, the total score) by applying the callback function to each element.
// The second argument to the reduce method (0) is the initial value of the accumulator (total).
// Finally, we return the total divided by the length of the array to get the average score.
//This is Clean, Less code and more efficient than the first method.
// It is also more readable and easier to understand for some developers, especially those familiar with functional programming concepts.
// However, it may be less performant than the first method for large arrays due to the overhead of the reduce method.

//Alternative 2: Using the Separate Sum Function

function sum(arr) {
  return arr.reduce((a, b) => a + b, 0);
}

function average(arr) {
  return sum(arr) / arr.length;
}

//This is Reusable architecture and separation of concerns. We have created a separate function called sum that takes an array as an argument and returns the sum of all the elements in the array.
// The average function then calls the sum function to get the total score and divides it by the length of the array to get the average score.
// This approach allows us to reuse the sum function in other parts of our code if needed, and it also makes our code more modular and easier to maintain.
// However, it may be less efficient than the first two methods due to the additional function call overhead.

//Alternative 3: Using the The "Safety-First" Average (With Guard Clauses)

function average(arr) {
  if (!arr || arr.length === 0) return 0;

  const total = arr.reduce((acc, val) => acc + val, 0);
  return Number((total / arr.length).toFixed(2));
}

//Line-by-Line Explanation:
//The "if (!arr || arr.length === 0)" statement Checks if the input is missing or the array is empty.

//The "return 0;" statement Provides a safe fallback value instead of letting the math fail.

//The "total / arr.length" statement Performs the core math.

//The ".toFixed(2)" statement Rounds the result to two decimal places (returns a string).

//The "Number(...)" statement Converts that string back into a numeric type.

//Why use this?
//for Reliability: The Guard Clause (if (!arr || arr.length === 0)) prevents the function from crashing or returning NaN.

//Formatted Output: Scores usually shouldn't have 15 decimal places. .toFixed(2) ensures the result looks like a real score (e.g., 85.33).

//One of the most common bugs in JavaScript is the "Divide by Zero" error. If an array is empty, 0 / 0 results in NaN (Not a Number). This version prevents that.

//This version is more robust and user-friendly, especially in real-world applications where you might encounter empty arrays or want a nicely formatted average score.

//Alternative 4: Using the The "Filter & Average" (Cleaning Data)

function average(arr) {
  const cleanScores = arr.filter(
    (num) => typeof num === "number" && !isNaN(num),
  );

  if (cleanScores.length === 0) return 0;

  return cleanScores.reduce((a, b) => a + b, 0) / cleanScores.length;
}

//Line-by-Line Explanation:
//The "arr.filter(...)" statement Creates a new array containing only valid items.

//This "typeof num === 'number' && !isNaN(num)" statement is The "cleaning" rule. It ensures the item is a number and not the special NaN value.

//In the "cleanScores.length" statement, We divide by the count of valid numbers, not the original array length, to keep the average accurate.

//Why use this?
//for Data Integrity: It ensures that only actual numbers are used in the calculation, ignoring strings like "80" or values like null.

//for Robustness: Perfect for processing data coming from a user form or an external API.

// In real datasets, you might have "null" values or strings accidentally mixed into your scores. This method "cleans" the data before calculating. It prevents NaN results and gives a more accurate average based on valid scores only.

//Alternative 5: Using the "Math Library" (Built-in Functions)

function average(arr) {
  if (arr.length === 0) return 0;
  const total = arr.reduce((a, b) => a + b, 0);
  return total / arr.length;
}

//Line-by-Line Explanation:
//The "if (arr.length === 0)" statement Checks for an empty array to prevent division by zero.
//The "arr.reduce(...)" statement Uses the reduce method to calculate the total score efficiently.
//The "return total / arr.length" statement Divides the total by the number of scores to get the average.

//Why use this?
//for Simplicity: It leverages JavaScript's built-in functions, making the code concise and easy to read.

//This version is similar to the first one but emphasizes the use of built-in JavaScript functions for clarity and efficiency. It checks for an empty array to prevent division by zero and uses the reduce method to calculate the total before dividing by the length of the array to get the average score.

//Alternative 6: Using the "Running Average" (Performance Optimization)

function getRunningAverage(prevAverage, newScore, totalCount) {
  return prevAverage + (newScore - prevAverage) / totalCount;
}

//Line-by-Line Explanation:
//"prevAverage" statement. Here, The average calculated before this new score arrived.

//The "newScore - prevAverage" statement Calculates the "difference" the new score introduces.

//The "/ totalCount" statement Smooths that difference out across all existing entries.

// The "prevAverage + ..." statement Adjusts the old average to include the new data point.

//Why use this?
//for Efficiency: This is O(1) complexity. It doesn't matter if you have 10 numbers or 10 million; the calculation takes the same amount of time.

//for Real-time Logic: Used in stock market "Moving Averages" or live gaming leaderboards.

//If you are dealing with a massive stream of data (like a sensor sending 100 scores per second), you don't want to re-sum the entire array every time. You can calculate the average incrementally. Each new score updates the average based on the previous average and the new score, without needing to loop through all scores again. This is especially useful in scenarios like real-time data processing or when working with large datasets where performance is a concern.

//In summary, there are multiple ways to calculate the average score in JavaScript, each with its own advantages and use cases. The choice of method depends on factors such as code readability, performance, and the need for data validation.
