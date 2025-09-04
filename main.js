//Task 1.1 
// var user_age = prompt("Enter your age:");
// if (user_age < 18) {
// 	alert("Access denied.");
// } else if(user_age >= 18 && user_age <= 60) {
// 	alert("Access allowed.");
// } else {
// 	alert("Rest recommended.");
// }

//Task 1.2
// alert("Enter 2 numbers");
// var a = prompt("First:");
// var b = prompt("Second:");
// do {
// 	sign = prompt("Enter sign to do arithmetic operation:")
// } while (sign !== "/" && sign !== "-" && sign !== "+" && sign !== "*")
// switch(sign) {
// 	case "/":
// 		alert(`You've chosen division: ${a / b}`)
// 		break;
// 	case "+":
// 		alert(`You've chosen addition: ${a + b}`)
// 		break;
// 	case "-":
// 		alert(`You've chosen subtraction : ${a - b}`)
// 		break;
// 	case "*":
// 		alert(`You've chosen multiplication: ${a * b}`)
// 		break;
// 	default:
// 		break;
// }

//Task 2.1
// for(var i = 1;i <= 50; i++) {
// 	if (i % 2 == 0) {
// 		console.log(i);
// 	}
// }

//Task 2.2
// var sum = 0;
// for(var i = 1; i <= 100; i++) {
// 	sum += i;
// }
// console.log(sum);

//Task 2.3
// var active = true;
// while (active) {
// 	var user_input = prompt("You can stop this! Just enter 'stop':");

// 	if (user_input == 'stop') {
// 		active = false;
// 	} else {
// 		alert("What have you entered? Only you can stop this apocalypse!");
// 	}
// }

//Task 3.1
// function isPrime(n) {
// 	if (n <= 1) {
//         return false;
//     }

//     for (var i = 2; i < n; i++)
//         if (n % i == 0) {
//             return false;
//         }

//     return true;
// }
// var number = prompt("Enter number to check if it's prime:");
// if(isPrime(number)) {
// 	alert("Your number is prime.");
// } else {
//     alert("Your number is not prime.");
// }

//Task 3.2
// function reverseString(str) {
// 	const array = [];

// 	for(var i = 0;i <= str.length; i++) {
// 		array.push(str[i]);
// 	}

// 	const array_1 = new Array(str.length);

// 	for(var i = 0;i <= str.length; i++) {
// 		array_1[i] = array.pop();
// 	}

// 	return array_1.join('');
// }
// var string = prompt("Enter string to reverse it: ");
// result = reverseString(string);
// alert(result);

//Task 3.3
// function getFactorial(n) {
// 	var factorial = 1;
//     for (var i = n; i > 1 ; i--) {
//         factorial *= i;
//     }
//     return factorial;
// }
// var number = prompt("Enter number to get it's factorial:");
// alert(getFactorial(number));

//Bonus task
var random_number = Math.floor(Math.random() * 100) + 1;
var active = true;
while (active) {
	do {
		var user_number = prompt("Guess the number(1-100):")
	} while (user_number < 1 || user_number > 100)
	if(random_number > user_number) {
		alert("Go higher.");
	} else if (random_number < user_number){
		alert("Go lower.");
	} else {
		alert("You've guessed it right.");
		active = false;
	}
}