/////////////////////////////////////chapter2///////////////////////
// Ans1/////
var username;
// Ans 2///
var myname = "Duaa Munawar";

// Ans 3 ///
var message = "Hello Worldsss"
alert(message);


////////////// ans4 
var studentname = "John Dooe"
alert(studentname);
var years = "18 Years Old"
alert(years);
var info = "certified mobile development"
alert(info);
// //////////ans5 
var pizzaa = "PIZZA \n PIZZ \n PIZ \n PI \n P"
alert(pizzaa)
// ans6///////////
var email = "23@gmail.com"
alert("My email is " + email);

// ans7////
var book = "A Smarter Way To learn js"
alert("I am trying to learn from a book" + book);
// ans8//////////
var yahhh = "yah i can wrtie HTML content through js"
console.log(yahhh);


// ///////////////////////////////////////CHAPTER3///////////////////////////////
// ans1////
var age = " I am 20 Year old"
alert(age)

// ans3///
var birthyear
birthyear = "2006"
console.log("my birth year is" + birthyear)

/////////// ans 4///////////
var visitorname = 'John Doe'
var product = "ordered 5 tshirt"
var quantity = "on XYZ clothing store"
console.log(visitorname + product + quantity);



////////////////////////////CHAPTER 4 ///////////////////

// Q1.Declare 3 variables in one statement.
////////////////////ANS 1///////////"
var myname = "dua", lastname = "Munawar", age = "20"

// Q2.Declare 5 legal & 5 illegal variable names///
///////////////////ANS 2/////////////////
// 5 legal variable name//////
var age;
var myName;
var my_name;
var my$name;
var my5name;

// 5 illegal varible name//////
// var if;
// var my name
// var 2age:
// var  %age;
// var my-username;

// Q3.Display this in your browser/////
// a) A heading stating "Rules for naming JS variables"//////
// var rulesjs = "rules for naming JS variables Variable names can only contain letters, numbers, $ and _. For example: $my_1stVariableVariable names must begin with a letter, $ or _. For example: $name, _name or name. Variable names are case sensitive.Variable names should not be JS keywords."
//  document.write(rulesjs)

// //  b) Variable names can only contain numbers, letters, $ ,_
// c) Variables must begin with a letter, $ or _ (underscore).

// d) Variable names are case SENSITIVE.////////////
// e) Variable names should not be JS KEYWORDS.


////////////////////////////////CHAPTER 5/////////////////////////////////

// Q1...Write a program that take two numbers & add them in a new variable. Show the result in your browser.

var a = 3;
var b = 5
var c = a + b;
document.write("Sum of 3 and 5 is", "", c ,"<br>")


// Q2..Repeat task for subtraction, multiplication, division & modulus.////


// SUBRACTION//////////
var a = 3;
var b = 5
var c = a - b;
document.write("Sub of 3 and 5 is", "", c,"<br>")
// MULTIPLY///////////
var a = 3;
var b = 5
var c = a * b;
document.write("MULTIPLY of 3 and 5 is", "", c ,"<br>")
// DIVIDE////
var a = 3;
var b = 5
var c = a / b;
document.write("DIVIDE of 3 and 5 is", "", c ,"<br>")
// MODULUS/////
var a = 3;
var b = 5
var c = a % b;
document.write("MODULUSof 3 and 5 is", "", c ,"<br>")


// //////////////////QUESTION 3/////////
// Do the following using JS Mathematic Expressions:////////////
// ANSWER3///////////////
// a. Declare a variable.//
var myname;
document.write( myname)
// b.Show the value of variable in your browser like "Value after variable declaration is: ??".///
var myName="Duaa"
document.write("Value after variable declaration is:" ,myName ,"<br>")
// c. Initialize the variable with some number.///////
var age=5;
//d. Show the value of variable in your browser like “Initial value:5”./////////////// 
document.write(age ,"<br>");
// e. Increment the variable.////
var age= 5;
++age
// f. Show the value of variable in your browser like “Value
// after increment is: 6”.
document.write("Value after increment: " + age ,"<br>");

// g. Add 7 to the variable.
var a =age+7
// h. Show the value of variable in your browser like “Value after addition is: 13”
document.write("Value after addition is:",a,"<br>")
//  i. Decrement the variable.////
a= --a
// j. Show the value of variable in your browser like “Value
// after decrement is: 12”.
document.write("Value after decrement is: " + a ,"<br>");
// k. Show the remainder after dividing the variable’s value
// by 3. 
// var b=3
// var c = b%a
// document.write(c)

var b = 3
var c = a % b;
document.write("Remainder is", " ", c ,"<br>")

// Q4. Cost of one movie ticket is 600 PKR. Write a script to
// store
// ticket price in a variable & calculate the cost of buying 5
// tickets
// to a movie

var cost=600
var price = cost*5
document.write("Total cost of 5 ticket is",price, "PKR", "<br>");


//Q 5. Write a script to display multiplication table of any
// number in your browser. /////////////
var num =7
document.write("Multiplication Table of " + num + "<br>");

document.write(num + " x 1 = " + num * 1 + "<br>");
document.write(num + " x 2 = " + num * 2 + "<br>");
document.write(num + " x 3 = " + num * 3 + "<br>");
document.write(num + " x 4 = " + num * 4 + "<br>");
document.write(num + " x 5 = " + num * 5 + "<br>");
document.write(num + " x 6 = " + num * 6 + "<br>");
document.write(num + " x 7 = " + num * 7 + "<br>");
document.write(num + " x 8 = " + num * 8 + "<br>");
document.write(num + " x 9 = " + num * 9 + "<br>");
document.write(num + " x 10 = " + num * 10 + "<br>");
// Q6. The Temperature Converter: It’s hot out! Let’s make a
// converter based on the steps here.
// a. Store a Celsius temperature into a variable.

// b. Convert it to Fahrenheit & output “NNoC is NNoF”.

// c. Now store a Fahrenheit temperature ito a variable.
// d. Convert it to Celsius & output “NNoF is NNQueryListEventoC
var c = 25;
var fahrenheit = (c * 9/5) + 32
document.write(c + "°C is " + fahrenheit + "°F");
var f = 98;
var celsius = (f - 32) * 5/9;
document.write(f + "°F is " + celsius + "°C");
// Q7. Write a program to implement checkout process of a
// shopping cart system for an e-commerce website. Store
// the following in variables///////////
var a=400
var b=800
var c=657
var d=544
var e= a+b+c+d
console.log(e)

// 10. Write a program to initialize a variable with some
// number and do arithmetic in following sequence:///////////
// a. Add 5
// b. Multiply by 10
// c. Divide the result by 2
// Perform all calculations in a single expression

var a=5; b=a*10 ; c= b/2;

