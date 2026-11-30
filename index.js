// TODO: Create a function called sum. The function will take in a parameter and calculate all the numbers from 0-> the parameter. You must check if the parameter is an integer first before any calculation is made. If the parameter is not a number,return a message stating, â€œThe value passed is not a numberâ€. You are NOT allowed to use methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Make sure to test your code effectively.

function sum(num1) {
  if (typeof num1 !== "number" || Number.isNaN(num1)) {
    return "The value passed is not a number";
  }

  return num1 >= 0 ? (num1 * (num1 + 1)) / 2 : (num1 * (1 - num1)) / 2;
}
console.log(sum(5));

// TODO: Create a function called ‘factorial’ that takes in a number as a parameter.The function will print the factorial of the entered number, e.g. factorial(4)->
4*3*2*1 //output 24
function factorial(n) {
  let result = 1;

  for (let i = n; i > 1; i--) {
    result *= i;
  }

  return result
}
console.log(factorial(4));

// TODO: Create a function called funkyMath . If this function is called with 2 arguments the function will subtract the first from the second. If the function is called with 3 arguments it will add all 3 numbers together. If the function is called with 4 arguments it will add together argument 1 and 2 , 3 and 4 separately. Then divide them accordingly, eg funkyMath(8,2,3,5)-> 8+2 divided by 3+5-> 10/8 //output 1,25
function funkyMath(...numbers) {
  if (numbers.length === 2) {
    return numbers[1] - numbers[0];
  }

  if (numbers.length === 3) {
    return numbers[0] + numbers[1] + numbers[2];
  }

  if (numbers.length === 4) {
    return (numbers[0] + numbers[1]) / (numbers[2] + numbers[3]);
  }
}

// TODO: Create a loop that will remove all the odd numbers from the array and add them to a new array. Use the current array [1, 2 , 33, 45, 6,44]. Bonus: Make sure to arrange them from smallest to biggest.()
const numbers = [1, 2, 33, 45, 6, 44];
const oddNumbers = [];

for (let i = numbers.length - 1; i >= 0; i--) {
  if (numbers[i] % 2 !== 0) {
    oddNumbers.push(numbers.splice(i, 1)[0]);
  }
}
oddNumbers.sort((a, b) => a - b);
console.log(oddNumbers);
console.log(numbers);


// TODO: Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car
const me = {
  firstName: "Alex",
  lastName: "Morgan",
  age: 25,
  favouriteColour: "blue",
  dreamCar: "Mercedas benz S-class coupe",
};
// TODO: Create and add a new property and value of ‘favourite food’ to the object.
me.favouriteFood = "cheesey pasta";
// TODO: . Now delete the age property from the object.
delete me.age;
