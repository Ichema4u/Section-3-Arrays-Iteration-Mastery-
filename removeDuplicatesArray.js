//Remove Duplicates from an Array

// Using Set

function removeDuplicates(arr) {
  return [...new Set(arr)];
}

//Line by line explanation:
//1. We define a function called removeDuplicates that takes an array (arr) as an argument.
//2. Inside the function, we create a new Set from the input array. A Set is a collection of unique values, so it automatically removes any duplicates from the array.
//3. We then use the spread operator (...) to convert the Set back into an array and return it as the result.

//Why this solution is the best:
//1. Fastest: The Set data structure is optimized for uniqueness, making it a very efficient way to remove duplicates from an array.
//2. Cleanest: The code is concise and easy to read, with a clear intent to remove duplicates using a Set.
//3. Industry standard: Using a Set to remove duplicates is a common and widely accepted approach in JavaScript, making it a standard solution for this problem.

//Alternative 1: Using Filter + indexOf

function removeDuplicates(arr) {
  return arr.filter((item, index) => arr.indexOf(item) === index);
}

//Line by line explanation:
//1. We define a function called removeDuplicates that takes an array (arr) as an argument.
//2. Inside the function, we use the filter method to create a new array that only includes unique items.
//3. The filter method takes a callback function that checks if the index of the current item (using indexOf) is equal to the current index in the iteration. If it is, it means this is the first occurrence of the item, and it will be included in the filtered array. If not, it means it's a duplicate and will be excluded.

//Why this solution is not the best:
//1. Slower: The indexOf method has to search through the array for each item, resulting in a time complexity of O(n^2) in the worst case, which is inefficient for large arrays.
//2. Less clean: The code is more verbose and less intuitive than using a Set, making it harder to understand at a glance.
//3. Not industry standard: While this approach works, it is not as commonly used as the Set method for removing duplicates, making it less recognizable to other developers.
//Shows understanding of index.

//Alternative 2: Using Manual Object Tracking

function removeDuplicates(arr) {
  let seen = {};
  let result = [];

  for (let item of arr) {
    if (!seen[item]) {
      seen[item] = true;
      result.push(item);
    }
  }
  return result;
}

//Line by line explanation:
//1. We define a function called removeDuplicates that takes an array (arr) as an argument.
//2. We initialize an empty object called seen to keep track of the items we have already encountered, and an empty array called result to store the unique items.
//3. We use a for...of loop to iterate through each item in the input array.
//4. Inside the loop, we check if the current item has not been seen before (i.e., if seen[item] is falsy). If it hasn't been seen, we mark it as seen by setting seen[item] to true and push it into the result array.
//5. Finally, we return the result array containing only unique items.

//Why this solution is not the best:
//1. More complex: This approach requires more lines of code and additional data structures (the seen object and result array), making it less straightforward than using a Set.
//2. Slower: The time complexity is O(n) for iterating through the array, but the additional operations of checking and updating the seen object can add overhead, especially for large arrays.
//3. Not industry standard: This method is less commonly used compared to the Set method for removing duplicates, making it less recognizable to other developers.

//This approach is Good for interviews and shows understanding of objects and iteration, but it is not the most efficient or clean solution for this problem. It demonstrates a manual way to track seen items, which can be useful in certain scenarios, but overall, the Set method is the preferred solution for removing duplicates from an array in JavaScript.

// Also, it Shows logic mastery and understanding of how to use objects to track state, which is a valuable skill in programming. However, for this specific problem, the Set method is more efficient and cleaner, making it the better choice in most cases.

//Alternative 3: Using the .reduce() Method

function removeDuplicates(arr) {
  return arr.reduce((acc, current) => {
    if (!acc.includes(current)) {
      acc.push(current);
    }
    return acc;
  }, []);
}

//Line-by-Line Explanation:

//In the "arr.reduce((acc, current) => { ... }, [])" statement, we start an empty array [] called the "accumulator" (acc).

// In this "if (!acc.includes(current))" statement, for every item in the original array, we check if it is already in our new accumulator array.

//In the "acc.push(current)" statement, if the item is not already in the accumulator array, we add it.

//In the "return acc" statement, We pass the updated unique list to the next iteration.

//Why use this?

//Immutability: It doesn't modify the original array; it builds a fresh one.

//Chainability: Since it’s a standard array method, you can chain it with other methods like .sort() or .map() in a single line.

//This is the functional programming alternative to your "Object Tracking" method. It builds a new array by checking if the next item already exists in the "accumulator." While it is more concise than the manual object tracking method, it is still less efficient than using a Set due to the includes() method having a time complexity of O(n) for each check, resulting in an overall time complexity of O(n^2) in the worst case. Therefore, while it demonstrates a functional programming approach, it is not the most efficient solution for removing duplicates from an array.

//Alternative 4: Using the "Sort and Compare" Method (Memory Efficient)

function removeDuplicates(arr) {
  const sorted = [...arr].sort();
  return sorted.filter((item, index) => item !== sorted[index + 1]);
}

//Line-by-Line Explanation:

//This "const sorted = [...arr].sort()" statement Creates a copy of the array and sort it alphabetically/numerically.

//In this "sorted.filter((item, index) => ...)" statement, We filter the sorted list.

//In the "item !== sorted[index + 1]" statement, We only keep the item if it is not the same as the item immediately to its right.

//Why use this?

//Efficiency for Large Data: While sorting takes time (O(nlogn)), the actual removal is lightning fast because it doesn't have to "search" the whole array; it just looks at the next neighbor.

//Predictability: This method is often used in low-level languages (like C++) where memory is tight.

//If you sort an array first, all duplicates will be sitting right next to each other. You only ever have to compare a number to the one immediately following it. If they are the same, you skip it. If they are different, you keep it. This is a very efficient way to remove duplicates without needing extra memory for a Set or an object to track seen items. However, it does modify the order of the original array, which may not be desirable in all cases.

// Alternative 5: Using the "In-Place" Splice (No New Array)

JavaScript;
function removeDuplicates(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        arr.splice(j, 1);
        j--; // Adjust index after removal
      }
    }
  }
  return arr;
}

//Line-by-Line Explanation:

//The "for (let i = 0; i < arr.length; i++)" statement is The "anchor" loop that picks a number.

//The "for (let j = i + 1; j < arr.length; j++)" statement is The "scout" loop that looks at everything ahead of the anchor.

// In the "if (arr[i] === arr[j])" statement, If they match, we found a duplicate.

// The "arr.splice(j, 1)" statement Removes 1 item at index j.

//It is the "j--" statement, Because the array just got shorter, we must move our scout back one step so we don't skip the next number.

//Why use this?

//for Low Memory Footprint: It doesn't create a Set or a result array; it modifies the input directly (Mutation).

// for Interview Challenge: This is a common "Constraint" question: "Remove duplicates without creating a second array."

// All previous methods create a copy of the array. If you are working with a massive array and want to save memory, you can delete items from the original array directly.

// This method uses nested loops to compare each element with every other element in the array. If a duplicate is found, it removes the duplicate using the splice method. However, this approach has a time complexity of O(n^2) due to the nested loops, making it inefficient for large arrays. Additionally, it modifies the original array, which may not be desirable in all cases. While it can be useful in certain scenarios where memory constraints are a concern, it is generally not recommended for removing duplicates from an array in JavaScript due to its inefficiency and potential side effects on the original data.

//In summary, the best solution for removing duplicates from an array in JavaScript is to use a Set, as it is the fastest, cleanest, and most industry-standard approach. The alternative methods using filter + indexOf, manual object tracking, and the reduce method are valid but less efficient and less clean compared to using a Set.
