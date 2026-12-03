// Q:1
// var king =prompt("Enter your city name");
// if (king == "Karachi") {
//     documennt.write("Welcome to city of lighthts" + king) 
// }

// Q:2
// var gender = prompt("Enter the gender");
// if (gender === "male"){
//     document.write("Good morning Sir.");    
// } else  {
//     document.write("Good morning Ma'am.");
    
// }
// // Q:3
// var signal =prompt("Signal color");
// if (signal ==="Red" ) {
//     document.write("Must Stop");

    
// }
// else if (signal === "Yellow") {
//     document.write("Ready to move");
// }
// else if (signal === "Green") {
//     document.write ("Move now");
// }
// Q:4
// var fuel ="Enter a fuel litres";

// if (fuel  < 0.25) {
//     alert("Please refill the fuel in your car");
    
// }
// Q:5(a)
// var a =4;
// if (++a === 5) {
//     alert ("given conditon for varble a is true");
// }
// (b)
// var b = 82;
// if (b++ ===  83) {
//     alert("given condition for variable b is true");
    
// }
//( c)
//  var c = 12;
// if (c++ === 13){
// alert("condition 1 is true");
// }
// if (c === 13){
// alert("condition 2 is true");
// }
// if (++c < 14){
// alert("condition 3 is true");
// }
// if(c === 14){
// alert("condition 4 is true");
// }
// (d)
//  var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost){
// alert("The cost equals");
// }
// (e)
// if (true){
// alert("True");
// }
// if (false){
// alert("False");
// }
// (f)

//  if("car" < "cat"){
// alert("car is smaller than cat");
// }
// Q:6
// var eng = +prompt("English Marks")
// var u = +prompt("Urdu Marks")
// var m = +prompt("Math Marks")
// var obtainedMarks = eng +  u + m ;
// var totalMarks = 300;
// var percentage = obtainedMarks / totalMarks * 100;
// if (percentage >= 80) {
//     alert("A-one grade Excellent")
// }else if (percentage >= 70) {
//     alert("A-grade good")
// }else if (percentage >= 60) {
//     alert("B-grade you need to improve")
// }else{
//     alert("your grade is fail")
// }

// Q:7
// var userName = +prompt("user to guesst the secrete number(1 t0 10)")
// var guest = 7;
// if (userName === guest) {
//     alert("Bingo! correct answer")
// }else if (userName + 1 === guest) {
//     alert("close enough the answer")
// }
// Q:8
// var check = +prompt ("Enter a number check if is divisible by 3")
// if (check %3 === 0) {
//    alert("The number is divisible by 3") 
// }
// Q:9
// var num =  +prompt("Enter a number") 
// if (num % 2 === 0 ) {
//     alert("Even number")
// }else{
//     alert("Odd number")
// }
// Q:10
// var temperature =  +prompt("Enter the current temperature")
// if (temperature >= 40) {
//     alert("It is too hot outside")
// }else if (temperature >= 30) {
//     alert("The weather today is normal")
// }else if (temperature >= 20) {
//     alert("Today's  weather is cool")
// }else if (temperature >= 10) {
//     alert(" OMG! Today's  weather is so cool")
// }
// Q: 11
var firstNum = +prompt("Enter first number:");
var secondNum = +prompt("Enter second number:");
var operation = prompt("Enter operation (+, -, *, /, %):");

if (operation === "+") {
  alert("Result: " + (firstNum + secondNum));
} else if (operation === "-") {
  alert("Result: " + (firstNum - secondNum));
} else if (operation === "*") {
  alert("Result: " + (firstNum * secondNum));
} else if (operation === "/") 
  alert("Result: " + (firstNum / secondNum));