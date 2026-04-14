// Challenge 1: The "Digital Doorman" (Basic)
// Create a function called checkAge(age) that returns a Promise.

// Rules: * If the age is 18 or older, resolve with the message: "Access Granted."

// If the age is under 18, reject with the message: "Access Denied."

// The Goal: Call the function and use .then() to log the success message and .catch() to log the error message.

// function checkAge(age) {
//   return new Promise((resolve, reject) => {
//     if (age >= 18) {
//       resolve("Access Granted");
//     } else {
//       reject("Acess Denied");
//     }
//   });
// }

// checkAge(20)
//   .then((value) => console.log(value))
//   .catch((err) => console.error(err));

//

// let BASE_URL = "https://jsonplaceholder.typicode.com/users";
// let button = document.getElementById("users-list");

// button.addEventListener("click", function () {
//   fetch(BASE_URL)
//     .then((response) => response.json())
//     .then((data) => {
//       // Step: Transform the array of objects into an array of strings
//       const names = data.map((user) => user.name);

//       // Step: Log the final array of names
//       console.log(names);

//       // We return it so it stays in the chain if needed later
//       return names;
//     })
//     .catch((error) => console.error("Network issue:", error));
// });

// 🟢 Level 1: The Basic Promise
// Task: Create a function called checkWeather.

// It should return a new Promise.

// Inside the promise, create a variable isSunny and set it to true.

// If isSunny is true, call resolve with the string "It is a beautiful day!".

// If it is false, call reject with the string "Bring an umbrella.".

// Goal: Practice the resolve/reject syntax.

function checkWeather() {
  return new Promise((resolve, reject) => {
    const isSunny = true;

    if (isSunny === true) {
      resolve("It is a beautiful day");
    } else {
      reject("Bring an umbrella");
    }
  });
}

checkWeather()
  .then((data) => {
    console.log(data); // This runs if resolve is called
  })
  .catch((error) => {
    console.log(error); // This runs if reject is called
  });

//   🟡 Level 2: The "Delayed" Delivery
// Task: Create a function called orderPizza.

// It should return a promise.

// Use setTimeout() to wait for 2 seconds (2000 milliseconds).

// Inside the timeout, resolve the promise with the string "Pizza is here! 🍕".

// Call the function and use .then() to console.log the result.

// Goal: Understand how promises handle time delays.

function orderPizza() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Added quotes around 'pizza' so it's a string
      const food = "pizza";
      resolve(`The ${food} is here! 🍕`);
    }, 2000);
  });
}

orderPizza()
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.error(error);
  });

//   🔴 Level 3: The Final Boss
// You’ve mastered the timer and the basic handoff. Now, let’s try Level 3 (Data Simulation). This one tests if you can handle logic inside the promise.

// The Task:

// Create getUserData(id).

// return a new Promise.

// If the id is less than 100, resolve an object: { id: id, username: "JS_Pro" }.

// Else (if id is 100 or more), reject a string: "User not found".

// The Goal:
// Call getUserData(50) and log the username. Then call it again with getUserData(150) and see if your .catch() successfully catches the error!

// Ready to try passing an ID into the function?

function getUserData(id) {
  return new Promise((resolve, reject) => {
    if (id < 100) {
      resolve(
        (user = {
          id: id,
          username: "JS_Pro",
        }),
      );
    } else {
      reject("User not Found");
    }
  });
}
getUserData(50).then((data) => {
  console.log(data);
});
getUserData(150)
  .then((data) => console.log(data))
  .catch((error) => console.error(error));

// 🏦 The Final Challenge: The Bank Sim
// To see if you’ve truly mastered the "logic inside the promise" without needing await, try this:

// Task: Create processPayment(amount, balance).

// Return a new Promise.

// Use a setTimeout of 1.5 seconds to simulate a bank "thinking."

// If amount is less than or equal to balance, resolve an object: { status: 'approved', remaining: balance - amount }.

// Else, reject a string: "Insufficient funds!".

// Can you write the code to process a $50 payment on a $100 balance?

function processPayment(amount, balance) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (amount <= balance) {
        resolve(`status: Approved, remainder:"$${balance - amount}`);
      } else {
        reject("Insufficient funds");
      }
    }, 1500);
  });
}

processPayment(150, 500)
  .then((data) => console.log(data))
  .then((balance) => console.log(balance))
  .catch((error) => console.error(error));
