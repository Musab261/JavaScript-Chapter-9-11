document.writeln("Question 1 <br>");
var city = prompt("Enter your city name:");
if (city == "Karachi" || city == "karachi") {
    document.writeln("Welcome to city of lights <br><br>")
}

document.writeln("Question 2 <br>");
var gender = prompt("Enter your gender:");
if (gender == "Male" || gender == "male") {
    document.writeln("Good Morning Sir <br><br>")
}
if (gender == "Female" || gender == "female") {
    document.writeln("Good Morning Ma'am <br><br>")
}

document.writeln("Question 3 <br>");
var color = prompt("Enter your traffic signal color:");
if (color == "Red" || color == "red") {
    document.writeln("Must Stop <br><br>")
}
if (color == "Orange" || color == "orange") {
    document.writeln("Ready to move <br><br>")
}
if (color == "Green" || color == "green") {
    document.writeln("Move now <br><br>")
}

document.writeln("Question 4 <br>");
var fuel = prompt("Enter the current fuel reading of car (in litres):");
if (fuel < 0.25) {
    document.writeln("Please refill the fuel in your car <br><br>")
}

document.writeln("Question 5a <br>");
var a = 4;
if (++a === 5) {
    document.writeln("given condition for variable a is true <br><br>");
}

document.writeln("Question 5b <br>");
var b = 82;
if (b++ === 83) {
    document.writeln("given condition for variable b is true <br><br>");
}

document.writeln("Question 5c <br>");
var c = 12;
if (c++ === 13) {
    document.writeln("condition 1 is true <br><br>");
}
if (c === 13) {
    document.writeln("condition 2 is true <br><br>");
}
if (++c < 14) {
    document.writeln("condition 3 is true <br><br>");
}
if (c === 14) {
    document.writeln("condition 4 is true <br><br>");
}

document.writeln("Question 5d <br>");
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
    document.writeln("The cost equals <br><br>");
}

document.writeln("Question 5e <br>");
if (true) {
    document.writeln("True <br><br>");
}
if (false) {
    document.writeln("False <br><br>");
}

document.writeln("Question 5f <br>");
if ("car" < "cat") {
    document.writeln("car is smaller than cat <br><br>");
}

document.writeln("Question 6 <br>");
document.writeln("<h1>Marks Sheet</h1><br><br>")
totalMarks = 300;
obtainedMarks = 0;
for (var i = 1; i <= 3; i++) {
    obtainedMarks += +prompt(`Enter your subject ${i} marks:`)
}
percentage = (obtainedMarks / totalMarks) * 100;
document.writeln(`Total marks: ${totalMarks} <br>`);
document.writeln(`Obtained marks: ${obtainedMarks} <br>`);
document.writeln(`Percentage: ${percentage}% <br>`);
if (percentage < 60) {
    document.writeln(`Grade: Fail <br>`);
    document.writeln(`Remarks: Sorry <br><br>`);
}
if (60 <= percentage < 70) {
    document.writeln(`Grade: B <br>`);
    document.writeln(`Remarks: You need to improve <br><br>`);
}
if (70 <= percentage < 80) {
    document.writeln(`Grade: A <br>`);
    document.writeln(`Remarks: Good <br><br>`);
}
else {
    document.writeln(`Grade: A-one <br>`);
    document.writeln(`Remarks: Excellent <br><br>`);
}

document.writeln("Question 7 <br>");
var random = Math.floor(Math.random() * 10);
var guess = +prompt("Guess a number b/w 1 to 10:");
if (random == guess) {
    document.writeln(`Bingo! Correct answer <br><br>`);
}
if (random == ++guess) {
    document.writeln(`Close enough to the correct answer <br><br>`);
}

document.writeln("Question 8 <br>");
var num = +prompt("Enter a number:");
if (num % 3 == 0) {
    document.writeln(`The number ${num} is divisible by 3. <br><br>`);
}
{
    document.writeln(`The number ${num} isn't divisible by 3. <br><br>`);
}

document.writeln("Question 9 <br>");
var numberCheck = +prompt("Enter a number:");
if (num % 2 == 0) {
    document.writeln(`The number ${num} is an even number. <br><br>`);
}
{
    document.writeln(`The number ${num} is an odd number. <br><br>`);
}

document.writeln("Question 10 <br>");
var temp = +prompt("What's the current temperature:");
if (20 >= temp > 10) {
    document.writeln(`OMG! Today’s weather is so Cool.`);
}
if (30 >= temp > 20) {
    document.writeln(`Today’s Weather is cool. <br><br>`);
}
if (40 >= temp > 30) {
    document.writeln(`The Weather today is Normal. <br><br>`);
}
if (temp > 40) {
    document.writeln(`It is too hot outside. <br><br>`);
}

document.writeln("Question 11 <br>");
var num1 = +prompt("Enter first number:");
var num2 = +prompt("Enter second number:");
var operation = prompt("Which operation do you want to perform (+,-,*,/)");
if (operation == "+"){
    document.writeln(`The sum of the numbers is ${num1+num2} <br><br>`);   
}
if (operation == "-"){
    document.writeln(`The difference of the numbers is ${num1-num2} <br><br>`);   
}
if (operation == "*"){
    document.writeln(`The multiple of the numbers is ${num1*num2} <br><br>`);   
}
if (operation == "/"){
    document.writeln(`The division of the numbers is ${num1/num2} <br><br>`);   
}