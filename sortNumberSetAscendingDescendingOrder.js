//Sort a Set of Numbers in Ascending & Descending Order

//Using the sort() Built-in

function sortAsc(arr) {
  return arr.sort((a, b) => a - b);
}

function sortDesc(arr) {
  return arr.sort((a, b) => b - a);
}

//Example Usage:

const numbers = [5, 2, 9, 1, 5, 6];
console.log(sortAsc(numbers)); // Output: [1, 2, 5, 5, 6, 9]
console.log(sortDesc(numbers)); // Output: [9, 6, 5, 5, 2, 1]

//Line by Line Explanation:

//1. We define a function sortAsc that takes an array arr as an argument.
//2. Inside the function, we call the sort() method on the array.
//3. We pass a comparison function (a, b) => a - b to the sort() method to sort the numbers in ascending order.
//4. The sorted array is returned in ascending order.
//5. We define another function sortDesc that also takes an array arr as an argument.
//6. Inside this function, we call the sort() method on the array again.
//7. We pass a different comparison function (a, b) => b - a to sort the numbers in descending order.
//8. The sorted array is returned in descending order.

//Why use this approach?

//1. The sort() method is a built-in JavaScript function that is optimized for performance.
//2. It allows us to easily sort numbers in both ascending and descending order by simply changing the comparison function.
//3. This approach is straightforward and concise, making it easy to read and understand.
//4. It is also efficient for sorting large arrays of numbers, as the underlying implementation of sort() is typically optimized for performance.
// It is Fast and Memory Efficient.

//Alternative 1: Using the Manual Bubble Sort

function bubbleSort(arr) {
  let a = [...arr];
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < a.length - 1; j++) {
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
      }
    }
  }
  return a;
}

//Example Usage:

const numbers2 = [5, 2, 9, 1, 5, 6];
console.log(bubbleSort(numbers2)); // Output: [1, 2, 5, 5, 6, 9]

//Line by Line Explanation:

//1. We define a function bubbleSort that takes an array arr as an argument.
//2. We create a copy of the input array "let a = [...arr]; " statement, to avoid mutating the original array.
//3. We use a nested loop "for (let i = 0; i < a.length; i++) {}"statement, to iterate through the array.
//4. The outer loop "for (let j = 0; j < a.length - 1; j++) {}" statement, runs from the first element to the last element of the array.
//5. The inner loop "if (a[j] > a[j + 1]) {}" stsatement, runs from the first element to the second-to-last element of the array.
//6. Inside the inner loop "a[j] > a[j + 1]" statement, we compare the current element a[j] with the next element a[j + 1].
//7. In the "[a[j], a[j + 1]] = [a[j + 1], a[j]];" statement, If the current element is greater than the next element, we swap them using destructuring assignment.
//8. After the loops finish, in the "return a;" statement, we return  the sorted array in ascending order.

//Why use this approach?

//1. Shows algorithm knowledge: This approach demonstrates a fundamental sorting algorithm (Bubble Sort) that is easy to understand and implement.
//2. It allows us to see the mechanics of sorting without relying on built-in functions.
//3. However, it is not the most efficient sorting algorithm for large datasets, as its time complexity is O(n^2).
// It is Simple and Educational but not recommended for large datasets.

//Alternative 2: Using the Manual Selection Sort

function selectionSort(arr) {
  let a = [...arr];
  for (let i = 0; i < a.length; i++) {
    let minIndex = i;
    for (let j = i + 1; j < a.length; j++) {
      if (a[j] < a[minIndex]) {
        minIndex = j;
      }
    }
    [a[i], a[minIndex]] = [a[minIndex], a[i]];
  }
  return a;
}

//Example Usage:
const numbers3 = [5, 2, 9, 1, 5, 6];
console.log(selectionSort(numbers3)); // Output: [1, 2, 5, 5, 6, 9]

//Line by Line Explanation:
//1. We define a function selectionSort that takes an array arr as an argument.
//2. We create a copy of the input array "let a = [...arr]; " statement, to avoid mutating the original array.
//3. We use a loop "for (let i = 0; i < a.length; i++) {}" statement, to iterate through the array.
//4. Inside the loop, we initialize a variable minIndex to keep track of the index of the minimum element found so far.
//5. We use another loop "for (let j = i + 1; j < a.length; j++) {}" statement, to iterate through the remaining unsorted elements of the array.
//6. Inside the inner loop, we compare the current element a[j] with the minimum element a[minIndex].
//7. If we find a smaller element, we update minIndex to the index of that element.
//8. After the inner loop finishes, we swap the minimum element found with the first unsorted element at index i using destructuring assignment.
//9. After the outer loop finishes, we return the sorted array in ascending order.

//Why use this approach?

//1. Shows algorithm knowledge: This approach demonstrates another fundamental sorting algorithm (Selection Sort) that is easy to understand and implement.
//2. It allows us to see the mechanics of sorting without relying on built-in functions.
//3. However, like Bubble Sort, it is not the most efficient sorting algorithm for large datasets, as its time complexity is also O(n^2).
// It is Simple and Educational but not recommended for large datasets.

//Alternative 3: Using the Spread + sort (Safe Copy)

function sortAsc(arr) {
  return [...arr].sort((a, b) => a - b);
}

//Example Usage:

const numbers4 = [5, 2, 9, 1, 5, 6];
console.log(sortAsc(numbers4)); // Output: [1, 2, 5, 5, 6, 9]

//Line by Line Explanation:

//1. We define a function sortAsc that takes an array arr as an argument.
//2. Inside the function, we create a new array using the spread operator [...arr] to make a copy of the input array.
//3. We call the sort() method on the copied array.
//4. We pass a comparison function (a, b) => a - b to the sort() method to sort the numbers in ascending order.
//5. The sorted array is returned in ascending order.

//Why use this approach?

//1. It combines the efficiency of the built-in sort() method with the safety of creating a copy of the original array.
//2. This approach prevents mutation of the original array, which is a good practice in functional programming and helps avoid unintended side effects.
//3. It is concise and easy to read, making it a clean and efficient way to sort an array without modifying the input.
//4. It is Fast, Memory Efficient, and Safe for Original Data.

//Alternative 4: Insertion Sort (The "Card Player's" Logic)

function insertionSort(arr) {
  let a = [...arr];
  for (let i = 1; i < a.length; i++) {
    let current = a[i];
    let j = i - 1;
    while (j >= 0 && a[j] > current) {
      a[j + 1] = a[j];
      j--;
    }
    a[j + 1] = current;
  }
  return a;
}

//Example Usage:

const numbers5 = [5, 2, 9, 1, 5, 6];
console.log(insertionSort(numbers5)); // Output: [1, 2, 5, 5, 6, 9]

//Line-by-Line Explanation:
//1. We define a "function insertionSort()" that takes an array "arr" as an argument.
//2. We create a copy of the input array "let a = [...arr]; " statement, to avoid mutating the original array.
//3. We use a loop "for (let i = 1; i < a.length; i++) {}" statement, to iterate through the array starting from the second element.
//4. Inside the loop, we store the current element in a variable "current" and initialize another variable "j" to keep track of the index of the last sorted element.
//5. We use a while loop "while (j >= 0 && a[j] > current) {}" statement, to compare the current element with the sorted elements to its left.
//6. If the current element is smaller than the compared element, we shift the larger element one position to the right.
//7. We continue this process until we find the correct position for the current element or reach the beginning of the array.
//8. Once we find the correct position, we insert the current element there.
//9. After the outer loop finishes, we return the sorted array in ascending order.

//Why use this?
//Real-world Efficiency: It is actually faster than most advanced algorithms for very small arrays (under 20 elements).

//Online Sorting: It can sort a list as it receives it, one item at a time.

//Stable: It doesn't change the relative order of elements with equal values.

//In-place: It requires only a constant amount of additional memory space.

//Educational Value: It is a great algorithm to understand the concept of sorting and how elements can be moved around in an array.

//Insertion sort works the way most people sort a hand of playing cards: you pick one card and "insert" it into its correct position relative to the cards already in your hand.
//This makes it an intuitive algorithm for learning about sorting.
//However, like Bubble Sort and Selection Sort, it is not the most efficient sorting algorithm for large datasets, as its average and worst-case time complexity is O(n^2).

//Alternative 5: Using the Merge Sort (The "Divide & Conquer" Pro)

function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

function merge(left, right) {
  let result = [],
    l = 0,
    r = 0;
  while (l < left.length && r < right.length) {
    if (left[l] < right[r]) result.push(left[l++]);
    else result.push(right[r++]);
  }
  return [...result, ...left.slice(l), ...right.slice(r)];
}

//Example Usage:

const numbers6 = [5, 2, 9, 1, 5, 6];
console.log(mergeSort(numbers6)); // Output: [1, 2, 5, 5, 6, 9]

//Line by Line Explanation:

//1. We define a function "mergeSort" that takes an array "arr" as an argument.

//2. We check if the length of the array in the "arr.length <= 1" statement,  is less than or equal to 1. If it is, we return the array in the " return arr;" statement, as it is already sorted.

//3. We calculate the midpoint of the array using "Math.floor(arr.length / 2)" statement. i.e., The "const mid = Math.floor(...)" statement, Finds the middle point to split the array.

//4. We recursively call mergeSort on the left half of the array (arr.slice(0, mid)) and store the result in a variable left. i.e., The "const left = mergeSort(arr.slice(...))" statement, Sorts the left half of the array recursively. The function calls itself recursively to break down the left and right halves.

//5. We recursively call mergeSort on the right half of the array (arr.slice(mid)) and store the result in a variable right.
//6. We call a helper function "merge" that takes the sorted left and right arrays as arguments and returns a single sorted array. i.e., The "return merge(left, right);" statement, Merges the sorted left and right halves back together in order.

//7. Inside the merge function "merge(left, right)" statement, we initialize an empty array "result" and two pointers "l" and "r" to keep track of our position in the left and right arrays. i.e., it is A helper function that takes two sorted arrays and zips them together into one. It uses two pointers (l and r) to track positions in the left and right arrays, comparing elements and building the result array in sorted order.

//8. We use a while loop in the "while (l < left.length && r < right.length) {}" statement, to compare elements from the left and right arrays and push the smaller element into the result array, moving the corresponding pointer.

//9. After the while loop, we concatenate any remaining elements from the left and right arrays to the result array and return it as seen in the "return [...result, ...left.slice(l), ...right.slice(r)];" statement. i.e., After one of the arrays is fully merged, we append any remaining elements from the other array to the result.

//10. The mergeSort function ultimately returns a fully sorted array in ascending order.

//Why use this?
//for High Performance: Its time complexity is O(nlogn), making it significantly faster than Bubble or Selection sort for large arrays.

//Predictable: It performs consistently regardless of how messy the initial data is.

//Stable: It maintains the relative order of equal elements.

//Versatile: It can be easily adapted to sort linked lists and large datasets that don't fit in memory.

// Merge sort is a recursive algorithm that splits an array in half repeatedly until it has many 1-item arrays, then "merges" them back together in order. This is how the .sort() method is actually implemented in many browser engines.

// Merge sort is also a powerful algorithm that efficiently sorts large datasets, making it a great choice for performance-critical applications.
// However, it does require additional space for the temporary arrays used during the merging process, so it may not be the best choice for memory-constrained environments. And it is more complex to implement than simpler algorithms like Bubble Sort or Insertion Sort.

//Alternative 6: Object Sorting (Property Chaining)

const users = [
  { name: "A", age: 30 },
  { name: "B", age: 25 },
  { name: "C", age: 35 },
  { name: "D", age: 28 },
  { name: "E", age: 22 },
  { name: "F", age: 40 },
];

const sortedUsersAsc = [...users].sort((a, b) => a.age - b.age);
const sortedUsersDesc = [...users].sort((a, b) => b.age - a.age);

//Example Usage:
console.log(sortedUsersAsc); // Output:
// [
//   { name: 'E', age: 22 },
//   { name: 'B', age: 25 },
//   { name: 'D', age: 28 },
//   { name: 'A', age: 30 },
//   { name: 'C', age: 35 },
//   { name: 'F', age: 40 }
// ]

console.log(sortedUsersDesc); // Output:
// [
//   { name: 'F', age: 40 },
//   { name: 'C', age: 35 },
//   { name: 'A', age: 30 },
//   { name: 'D', age: 28 },
//   { name: 'B', age: 25 },
//   { name: 'E', age: 22 }
// ]

//Line by Line Explanation:

//1. We have an array of user objects, each with a name and age property.

//2. We create two new arrays sortedUsersAsc and sortedUsersDesc by copying the original users array using the spread operator [...users] to avoid mutating the original array.

//3. We call the sort() method on the copied array and pass a comparison function (a, b) => a.age - b.age to sort the users by their age property in ascending order.

//4. We call the sort() method again with a different comparison function (a, b) => b.age - a.age to sort the users by their age property in descending order.

//4. The sorted array of user objects is returned, with the users ordered by age from youngest to oldest and then from oldest to youngest.

//Why use this?
//Industry Standard: This is how you build "Sort by Price" or "Sort by Date" features in e-commerce.

//In real apps, you rarely sort just numbers; you sort Objects (like a list of users by age).

//In summary, while the built-in sort() method is the most efficient and straightforward way to sort an array of numbers in JavaScript, understanding and implementing manual sorting algorithms like Bubble Sort, Selection Sort, Insertion Sort, and Merge Sort can provide valuable insights into how sorting works and help you develop a deeper understanding of algorithmic concepts. Each approach has its own advantages and use cases, so it's important to choose the right one based on the specific requirements of your application.
