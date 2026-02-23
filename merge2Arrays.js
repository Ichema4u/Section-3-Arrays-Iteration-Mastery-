//Merge Two Arrays

// Using the Concat

function merge(arr1, arr2) {
  return arr1.concat(arr2);
}

//for example

console.log(merge([1, 2, 3], [4, 5, 6])); // Output: [1, 2, 3, 4, 5, 6]

//Line by Line Explanation

//1. We define a function named `merge` that takes two parameters, `arr1` and `arr2`, which are the two arrays we want to merge.

//2. Inside the function, we use the `concat` method of the first array (`arr1`) to combine it with the second array (`arr2`). The `concat` method returns a new array that contains all the elements of both arrays in the order they were provided.

//3. Finally, we return the merged array as the output of the function.

//Why This Works
//The `concat` method is a built-in JavaScript function that is specifically designed to merge arrays. It creates a new array that includes all the elements from the original arrays without modifying them. This makes it an efficient and straightforward way to combine two arrays into one.

//This function will work for any two arrays, regardless of their contents or lengths. It simply combines them into a single array without modifying the original arrays. It is a Classic approach to merging arrays in JavaScript and is widely used due to its simplicity and effectiveness.

//Alternative 1: Using the Spread Operator

function merge(arr1, arr2) {
  return [...arr1, ...arr2];
}

//for example

console.log(merge([1, 2, 3], [4, 5, 6])); // Output: [1, 2, 3, 4, 5, 6]

//Line by Line Explanation

//1. We define a function named `merge` that takes two parameters, `arr1` and `arr2`, which are the two arrays we want to merge.

//2. Inside the function, we use the spread operator (`...`) to unpack the elements of both arrays into a new array. The spread operator allows us to take all the elements from `arr1` and `arr2` and include them in a new array literal.

//3. Finally, we return the new array that contains all the elements from both input arrays.

//Why This Works
//The spread operator is a modern JavaScript feature that provides a concise and readable way to merge arrays. It allows us to easily combine the elements of multiple arrays into a single array without modifying the original arrays. This approach is often preferred for its simplicity and clarity, making it a popular choice for merging arrays in modern JavaScript development.

//Alternative 2: Using the Loop Push

function merge(arr1, arr2) {
  let result = [...arr1];
  for (let item of arr2) {
    result.push(item);
  }
  return result;
}

//for example

console.log(merge([1, 2, 3], [4, 5, 6])); // Output: [1, 2, 3, 4, 5, 6]

//Line by Line Explanation

//1. We define a function named `merge` that takes two parameters, `arr1` and `arr2`, which are the two arrays we want to merge.

//2. We create a new array called `result` and initialize it with the elements of `arr1` using the spread operator. This ensures that we start with a copy of the first array.

//3. We use a `for...of` loop to iterate over each element (`item`) in the second array (`arr2`). Inside the loop, we use the `push` method to add each item from `arr2` to the `result` array.
//4. After the loop has finished, we return the `result` array, which now contains all the elements from both `arr1` and `arr2`.

//Why This Works
//This approach manually iterates through the second array and adds each of its elements to the result array. It demonstrates iteration mastery by explicitly showing how to loop through an array and modify another array using the `push` method.
// While it is more verbose than the previous methods, it provides a clear example of how to merge arrays using basic JavaScript constructs, making it a valuable learning exercise for understanding array manipulation and iteration in JavaScript.

//Alternative 3: The "In-Place" Push (Memory Optimized)

function mergeInPlace(arr1, arr2) {
  arr1.push(...arr2);
  return arr1;
}

//for example

console.log(mergeInPlace([1, 2, 3], [4, 5, 6])); // Output: [1, 2, 3, 4, 5, 6]

//Line by Line Explanation

//1. We define a function named `mergeInPlace` that takes two parameters, `arr1` and `arr2`, which are the two arrays we want to merge.

//2. Inside the function, we use the `push` method on `arr1` along with the spread operator to add all elements of `arr2` directly into `arr1`. This modifies `arr1` in place, meaning that it will now contain all the elements from both arrays without creating a new array.

//3. Finally, we return `arr1`, which now contains the merged elements from both arrays.

//Why use this?
//Performance: It avoids the "overhead" of creating a completely new array object.

//Memory Management: If arr1 is already very large, modifying it "in-place" is much more efficient than duplicating its contents into a new variable.

//The previous methods all create a new third array. If you are merging two massive arrays, creating a third one can consume a lot of memory. This method pushes the second array directly into the first one.

//Note: This method modifies the original `arr1` array. If you need to keep `arr1` unchanged, you should use one of the previous methods that create a new array instead.

//Alternative 4: Using Array.prototype.push.apply (The Legacy Pro)

function mergeLegacy(arr1, arr2) {
  Array.prototype.push.apply(arr1, arr2);
  return arr1;
}

//for example

console.log(mergeLegacy([1, 2, 3], [4, 5, 6])); // Output: [1, 2, 3, 4, 5, 6]

//Line-by-Line Explanation

//1. We define a function named `mergeLegacy` that takes two parameters, `arr1` and `arr2`, which are the two arrays we want to merge.

//2. Inside the function, in the "Array.prototype.push" expression, We grab the "push" logic directly from the JavaScript blueprints.

// 3. Then we use `Array.prototype.push.apply` to call the `push` method on `arr1`, passing all elements of `arr2` as arguments. This effectively merges `arr2` into `arr1` without creating a new array. i.e., with the "".apply(arr1, arr2)" expression, We tell JavaScript: "Execute this push function. Use arr1 as the target, and take all items from arr2 as the arguments."

//3. Finally, we return `arr1`, which now contains all the elements from both arrays.

//Why use this?
//Legacy Compatibility: It works in very old browsers where the spread operator (...) would cause a crash.

//Technical Depth: It shows you understand how to borrow methods from the Array prototype and "apply" them to a different context.

//Before the spread operator existed, this was how senior developers merged arrays without creating a new one. You might see this in older "Enterprise" codebases.

//This method is a bit more "old-school" and is used to merge arrays without creating a new array. It uses the `apply` method to call the `push` function on `arr1`, passing all elements of `arr2` as arguments.

//Note: Like the previous method, this also modifies `arr1` in place. If you want to keep `arr1` unchanged, you should use one of the earlier methods that create a new array instead.

//Alternative 5: The "Infinite" Merge (Handling Many Arrays)

function mergeAll(...arrays) {
  return arrays.reduce((acc, curr) => [...acc, ...curr], []);
}

// Example usage:
// mergeAll([1], [2], [3], [4]); // [1, 2, 3, 4]

//line-by-Line Explanation

//1. We define a function named `mergeAll` that takes a variable number of arguments using the Rest Parameter syntax (`...arrays`). This allows us to pass any number of arrays to the function, and they will be collected into a single array called `arrays`. function mergeAll(...arrays): Also, The "...", here is a Rest Parameter. it gathers all arguments passed to the function into one big array called arrays.

//2. Inside the function, we use the `reduce` method to iterate over the `arrays` and merge them into a single array. The `reduce` method takes a callback function and an initial value (in this case, an empty array `[]`). With "[...acc, ...curr]" expression, For every array in our list, we take what we have so far (acc) and spread the next array (curr) into it. This creates a new array that combines all the elements up to that point.

//3. The callback function `(acc, curr) => [...acc, ...curr]` takes the accumulated result (`acc`) and the current array being processed (`curr`). It uses the spread operator to combine the accumulated array with the current array, effectively merging them together.

//4. Finally, the `reduce` method returns the fully merged array, which is the result of combining all the input arrays. This merged array is then returned by the `mergeAll` function. The final result is a single array that contains all the elements from all the input arrays, regardless of how many there are. This method is particularly useful when you don't know in advance how many arrays you will need to merge.

//Why use this?
//Scalability: It handles any number of inputs.

//Functional Programming: It uses reduce to treat the "merging" as a cumulative process.

//What if you need to merge 3, 5, or 10 arrays at once? Instead of passing two parameters, we can use the "Rest Parameter" to merge an unlimited number of arrays.

//This method is a more advanced approach that allows you to merge an unlimited number of arrays at once. It uses the `reduce` method to iteratively combine all the arrays into a single array, making it a powerful tool for handling multiple arrays in a functional programming style.

//Note: This method creates a new array and does not modify any of the input arrays. If you want to merge arrays without creating a new one, you would need to use one of the previous methods that modify an existing array in place.

//In summary, there are multiple ways to merge arrays in JavaScript, each with its own advantages and use cases. The choice of method depends on factors such as performance requirements, memory constraints, and the need to preserve original arrays. Whether you prefer the simplicity of `concat`, the modern syntax of the spread operator, or the in-place modification of `push`, understanding these different approaches allows you to effectively merge arrays in various scenarios.
