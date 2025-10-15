var rand1 = Math.floor(Math.random() * 6) + 1;

var randDiceimage = "images/dice" +rand1 + ".png"

var image1 = document.querySelectorAll("img")[0];

image1.setAttribute("src" , randDiceimage);
var rand2 = Math.floor(Math.random() * 6) + 1;

var randDiceimage2 = "images/dice" +rand2+ ".png";

var image1 = document.querySelectorAll("img")[1];

image1.setAttribute("src" , randDiceimage2);

 if(rand1 > rand2)
 document.querySelector("h1").innerHTML = " Player 1 wins";
else if (rand2 > rand1)
 document.querySelector("h1").innerHTML = " Player 2 wins";
else
document.querySelector("h1").innerHTML = " draw";