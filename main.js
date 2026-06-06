let numbers = [3, 5, -7, 9, 11, 13, 15, 17, 19, -21];

let sorted = numbers.sort((a, b) => a - b);

console.log(sorted);

let sorted2 = numbers.sort((a, b) => b - a);
console.log(sorted2);