// 1. Write a function that displays current date & time in your browser. 
function displayDateTime() {
    const now = new Date();
    document.write("Current Date and Time: " + now.toString() + "<br>");
}
console.log(displayDateTime());

// 2. Write a function that takes first & last name and then it greets the user using his full name. 
function greetUser(firstName, lastName) {
    const fullName = firstName + " " + lastName;
    document.write("Hello, " + fullName + "!<br>");
}
console.log(greetUser("Qazi", "Jawad"));
// 3. Write a function that adds two numbers (input by user) and returns the sum of two numbers. 
function addNumbers(num1, num2) {
    return num1 + num2;
}

console.log(addNumbers(5, 7));

// 4. Calculator: Write a function that takes three arguments num1, num2 & operator & compute the desired operation. Return and show the desired result in your browser. 
function calculator(num1, num2, operator) {
    if (operator === "+") {
        return num1 + num2;
    } else if (operator === "-") {
        return num1 - num2;
    } else if (operator === "*") {
        return num1 * num2;
    } else if (operator === "/") {
        return num1 / num2;
    } else {
        return "Invalid operator";
    }
}
console.log(calculator(10, 5, "+")); 

// 5. Write a function that squares its argument. 
function squareNumber(num) {
    return num * num;
}
console.log(squareNumber(4));

// 6. Write a function that computes factorial of a number. 
function factorial(num) {
    if (num === 0 || num === 1) {
        return 1;
    }
    return num * factorial(num - 1);
}
console.log(factorial(5));

// 7. Write a function that take start and end number as inputs & display counting in your browser.
function displayCounting(start, end) {
    for (let i = start; i <= end; i++) {
        document.write(i + " ");
    }
    document.write("<br>"); 
}
console.log(displayCounting(1, 10));

// 8. Write a nested function that computes hypotenuse of a right angle triangle. Hypotenuse2 = Base2 + Perpendicular2 
// Take base and perpendicular as inputs. Outer function : calculateHypotenuse() Inner function: calculateSquare() 
function calculateHypotenuse(base, perpendicular) {
    function calculateSquare(num) {
        return num * num;
    }
    const hypotenuse = Math.sqrt(calculateSquare(base) + calculateSquare(perpendicular));
    return hypotenuse;
}
console.log(calculateHypotenuse(3, 4));


// 9. Write a function that calculates the area of a rectangle. A = width * height Pass width and height in following manner: i. Arguments as value ii. Arguments as variables 
function calculateArea(width, height) {
    return width * height;
}
console.log(calculateArea(5, 10));
let w = 7;
let h = 12;
console.log(calculateArea(w, h));

// 10. Write a JavaScript function that checks whether a passed string is palindrome or not? A palindrome is word, phrase, or sequence that reads the same backward as forward, e.g., madam. 
function isPalindrome(str) {
    const reversedStr = str.split('').reverse().join('');
    return str === reversedStr;
}
console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));

// 11. Write a JavaScript function that accepts a string as a parameter and converts the first letter of each word of the string in upper case. EXAMPLE STRING : 'the quick brown fox' EXPECTED OUTPUT : 'The Quick Brown Fox' 
function capitalizeFirstLetter(str) {
    const words = str.split(' ');
    for (let i = 0; i < words.length; i++) {
        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }
    return words.join(' ');
}
console.log(capitalizeFirstLetter('the quick brown fox'));

// 12. Write a JavaScript function that accepts a string as a parameter and find the longest word within the string. EXAMPLE STRING : 'Web Development Tutorial' EXPECTED OUTPUT : 'Development' 
function findLongestWord(str) {
    const words = str.split(' ');
    let longestWord = "";
    for (let word of words) {
        if (word.length > longestWord.length) {
            longestWord = word;
        }
    }
    return longestWord;
}
console.log(findLongestWord('Web Development Tutorial'));

// 13. Write a JavaScript function that accepts two arguments, a string and a letter and the function will count the number of occurrences of the specified letter within the string. Sample arguments : 'JSResourceS.com', 'o' 
function countLetterOccurrences(str, letter) {
    let count = 0;
    for (let char of str) {
        if (char.toLowerCase() === letter.toLowerCase()) {
            count++;
        }
    }
    return count;
}
console.log(countLetterOccurrences('JSResourceS.com', 'o'));

// 14. The Geometrizer Create 2 functions that calculate properties of a circle, using the definitions here. Create a function called calcCircumference: • Pass the radius to the function. • Calculate the circumference based on the radius, and output "The circumference is NN". Create a function called calcArea: • Pass the radius to the function. • Calculate the area based on the radius, and output "The area is NN". Circumference of circle = 2πr Area of circle = πr2
function calcCircumference(radius) {
    const circumference = 2 * Math.PI * radius;
    document.write("The circumference is " + circumference.toFixed(2) + "<br>");
}
function calcArea(radius) {
    const area = Math.PI * radius * radius;
    document.write("The area is " + area.toFixed(2) + "<br>");
}
calcCircumference(5);
calcArea(5);

displayDateTime();
greetUser("Qazi", "Jawad");
document.write("Sum: " + addNumbers(10, 20) + "<br>");
displayCounting(1, 10);
