// String Manipulation Functions

// Reverse a string
function reverseString(str) {
  return str.split("").reverse().join("");
}

// Count characters in a string
function countCharacters(str) {
  return str.length;
}

// Capitalize first letter of each word
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// Array Functions

// Get the maximum number in an array
function findMax(arr) {
  return Math.max(...arr);
}

// Get the minimum number in an array
function findMin(arr) {
  return Math.min(...arr);
}

// Sum all numbers in an array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

// Filter array using a condition function
function filterArray(arr, conditionFn) {
  return arr.filter(conditionFn);
}

// Mathematical Functions

// Calculate factorial of a number
function factorial(n) {
  if (n < 0) return undefined;
  if (n === 0) return 1;
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

// Check if number is prime
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

// Generate Fibonacci sequence up to n terms
function fibonacci(n) {
  const seq = [0, 1];
  for (let i = 2; i < n; i++) {
    seq.push(seq[i - 1] + seq[i - 2]);
  }
  return seq.slice(0, n);
}
