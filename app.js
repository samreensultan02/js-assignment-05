// chap 21-25 String Methods | JAVASCRIPT 

//  Q1 

var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName + " " + lastName;
document.write("<h3>Q1: Hello " + fullName + "!</h3>");

//  Q2 
var favMobile = prompt("Enter your favorite mobile phone model:");
document.write("<h3>Q2: My favorite phone is: " + favMobile + "<br>Length of string: " + favMobile.length + "</h3>");

// Q3 
var word1 = "Pakistani";
var indexN = word1.indexOf("n");
document.write("<h3>Q3: String: " + word1 + "<br>Index of 'n': " + indexN + "</h3>");

//  Q4 
var word2 = "Hello World";
var lastIndexL = word2.lastIndexOf("l");
document.write("<h3>Q4: String: " + word2 + "<br>Last index of 'l': " + lastIndexL + "</h3>");

//  Q5 
var word3 = "Pakistani";
var charAt3 = word3.charAt(3);
document.write("<h3>Q5: String: " + word3 + "<br>Character at index 3: " + charAt3 + "</h3>");

//  Q6 
var fullName2 = firstName.concat(" ", lastName);
document.write("<h3>Q6: Hello (using concat) " + fullName2 + "!</h3>");

//  Q7 
var city = "Hyderabad";
var newCity = city.replace("Hyder", "Islam");
document.write("<h3>Q7: City: " + city + "<br>After replacement: " + newCity + "</h3>");

//  Q8 
var message = "Ali and Sami are best friends. They play cricket and football together.";
var replacedMsg = message.replace(/and/g, "&");
document.write("<h3>Q8: " + replacedMsg + "</h3>");

//  Q9 
var strNum = "472";
var num = Number(strNum);
document.write("<h3>Q9: Value: " + strNum + " (type: " + typeof strNum + ")<br>Value: " + num + " (type: " + typeof num + ")</h3>");

//  Q10 
var userInput = prompt("Enter any word:");
document.write("<h3>Q10: User input: " + userInput + "<br>Upper case: " + userInput.toUpperCase() + "</h3>");

//  Q11 
var userInput2 = prompt("Enter any sentence for title case:");
var titleCase = userInput2.charAt(0).toUpperCase() + userInput2.slice(1).toLowerCase();
document.write("<h3>Q11: Input: " + userInput2 + "<br>Title Case: " + titleCase + "</h3>");

//  Q12 
var num2 = 35.36;
var str = num2.toString().replace(".", "");
document.write("<h3>Q12: Number: " + num2 + "<br>Result: " + str + "</h3>");

//  Q13 
var username = prompt("Enter a username:");
var invalidChars = [33, 44, 46, 64]; // ! , . @
var isValid = true;

for (var i = 0; i < username.length; i++) {
    if (invalidChars.includes(username.charCodeAt(i))) {
        isValid = false;
        break;
    }
}
if (isValid) {
    document.write("<h3>Q13: Valid Username: " + username + "</h3>");
} else {
    document.write("<h3>Q13: Please enter a valid username (without @ , . !)</h3>");
}

//  Q14 
var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var search = prompt("Welcome to ABC Bakery. What do you want to order?").toLowerCase();
var found = false;

for (var i = 0; i < A.length; i++) {
    if (A[i].toLowerCase() === search) {
        found = true;
        break;
    }
}
if (found) {
    document.write("<h3>Q14: " + search + " is available at index " + i + " in our bakery.</h3>");
} else {
    document.write("<h3>Q14: We are sorry. " + search + " is not available in our bakery.</h3>");
}

//  Q15 
var password = prompt("Enter your password:");
var passValid = true;

if (password.length < 6) {
    passValid = false;
    document.write("<h3>Q15: Password must be at least 6 characters long.</h3>");
} else if (!isNaN(password.charAt(0))) {
    passValid = false;
    document.write("<h3>Q15: Password cannot start with a number.</h3>");
} else {
    var hasAlphabet = false, hasNumber = false;
    for (var i = 0; i < password.length; i++) {
        var code = password.charCodeAt(i);
        if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
            hasAlphabet = true;
        }
        if (code >= 48 && code <= 57) {
            hasNumber = true;
        }
    }
    if (!(hasAlphabet && hasNumber)) {
        passValid = false;
        document.write("<h3>Q15: Password must contain both alphabets and numbers.</h3>");
    }
}

if (passValid) {
    document.write("<h3>Q15: Valid password entered.</h3>");
}

//  Q16 
var university = "University of Karachi";
var uniArray = university.split("");
document.write("<h3>Q16:</h3>");
for (var i = 0; i < uniArray.length; i++) {
    document.write(uniArray[i] + "<br>");
}

//  Q17 
var userInput3 = prompt("Enter a word to check last character:");
var lastChar = userInput3.charAt(userInput3.length - 1);
document.write("<h3>Q17: User input: " + userInput3 + "<br>Last character: " + lastChar + "</h3>");

//  Q18
var text = "The quick brown fox jumps over the lazy dog";
var words = text.toLowerCase().split(" ");
var count = 0;

for (var i = 0; i < words.length; i++) {
    if (words[i] === "the") {
        count++;
    }
}
document.write("<h3>Q18: Text: " + text + "<br>There are " + count + " occurrence(s) of word 'the'</h3>");


// chap 26-30 MATH METHODS | JAVASCRIPT 

// Q1
var num1 = +prompt("Enter a positive integer:");
document.write("<h3>Q1</h3>");
document.write("Number: " + num1 + "<br>");
document.write("Round off value: " + Math.round(num1) + "<br>");
document.write("Floor value: " + Math.floor(num1) + "<br>");
document.write("Ceil value: " + Math.ceil(num1) + "<br><br>");


// Q2
var num2 = +prompt("Enter a negative floating point number:");
document.write("<h3>Q2</h3>");
document.write("Number: " + num2 + "<br>");
document.write("Round off value: " + Math.round(num2) + "<br>");
document.write("Floor value: " + Math.floor(num2) + "<br>");
document.write("Ceil value: " + Math.ceil(num2) + "<br><br>");


// Q3
var num3 = +prompt("Enter a number to find absolute value:");
document.write("<h3>Q3</h3>");
document.write("The absolute value of " + num3 + " is " + Math.abs(num3) + "<br><br>");


// Q4
var dice = Math.floor(Math.random() * 6) + 1;
document.write("<h3>Q4</h3>");
document.write("Random dice value: " + dice + "<br><br>");


// Q5
var coin = Math.floor(Math.random() * 2) + 1; // 1 or 2
document.write("<h3>Q5</h3>");
if (coin === 1) {
    document.write("Random coin value: Heads<br><br>");
} else {
    document.write("Random coin value: Tails<br><br>");
}


// Q6
var randomNum = Math.floor(Math.random() * 100) + 1;
document.write("<h3>Q6</h3>");
document.write("Random number between 1 and 100: " + randomNum + "<br><br>");


// Q7
var weight = prompt("Enter your weight:");
document.write("<h3>Q7</h3>");
document.write("The weight of user is " + parseFloat(weight) + " kilograms<br><br>");


// Q8
var secret = Math.floor(Math.random() * 10) + 1;
var guess = +prompt("Guess the secret number between 1 and 10:");
document.write("<h3>Q8</h3>");
if (guess === secret) {
    document.write("Congratulations! You guessed the secret number.<br>");
} else {
    document.write("Try again! The secret number was " + secret + "<br>");
}