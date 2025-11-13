var userInput = parseInt(prompt("enter a number"));
var h1 = document.querySelector("h1");
var colors = ["red","green","blue","orange","yellow","brown","blueviolet","chartreuse","dodgerblue","tomato"]
let i = 0;
let j = 0;
function count(){
if(!(i>userInput)){
h1.innerText = i;
if(j>10){
    j = 0
    document.querySelector("body").style.backgroundColor = colors[j]
}
else{
document.querySelector("body").style.backgroundColor = colors[j]
}

i++    
j++
}
else{
    clearInterval(timerId)
}
}

var timerId = setInterval(count,1000)