# Ex.06 Design of a Standard Calculator
## Date: 3-12-2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
code.html
```
<html>
    <head>
        <title>Calculator</title>
        <link rel="stylesheet" href="code.css">
        <script src="code.js"></script>
    </head>

    <body>
        <h1>DEEPAK SREEMAN S | 26003612</h1>
        <div class="calc">
            <input type="text" id="display">
            <div>
                <button onclick="pressnumber('1')">1</button>
                <button onclick="pressnumber('2')">2</button>
                <button onclick="pressnumber('3')">3</button>
                <button onclick="presssign('+')">+</button>
            </div>
            <div>
                <button onclick="pressnumber('4')">4</button>
                <button onclick="pressnumber('5')">5</button>
                <button onclick="pressnumber('6')">6</button>
                <button onclick="presssign('-')">-</button>
            </div>
            <div>
                <button onclick="pressnumber('7')">7</button>
                <button onclick="pressnumber('8')">8</button>
                <button onclick="pressnumber('9')">9</button>
                <button onclick="presssign('*')">X</button>
            </div>
            <div>
                <button onclick="AC()">AC</button>
                <button onclick="pressnumber('0')">0</button>
                <button onclick="calculate()">=</button>
                <button onclick="presssign('/')">/</button>
            </div>
        </div>
    </body>
</html>
```
code.css
```
body{
    background-color: bisque;
    padding: 20px;
    margin: 30px;
}
.calc{
    background-color: red;
    width: 300px;
    height: 270px;
    padding:30px;
    margin:20px;
    border-radius: 7px;
}
input{
    width: 280px;
    height: 28px;
    border-radius: 5px;
}
button{
    background-color: goldenrod;
    color:white;
    width: 50px;
    height: 50px;
    margin: 2px;
    border-radius: 6px;
}
```
code.js
```
function pressnumber(v1){
    document.getElementById('display').value+=v1;
}
function presssign(v2){
    document.getElementById('display').value+=v2;
}
function AC(){
    document.getElementById('display').value="";
}
function calculate(){
    var expr=document.getElementById('display').value;
    document.getElementById('display').value=eval(expr);
}
```
## OUTPUT:
![alt text](image.png)
![alt text](image-1.png)
## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
