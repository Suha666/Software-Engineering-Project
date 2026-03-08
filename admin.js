let games = JSON.parse(localStorage.getItem("games"))||[];
const form = document.getElementById("game-form");
const gameList = document.getElementById("game-list");

function showgamedetails(){ 
gameList.innerHTML = "";
for(let i=0;i<games.length;i++){gameList.innerHTML +="<div>"+"<span>"+games[i].title+" ("+games[i].mood+")</span>"+"<button onclick='deleteGame("+i+")'>Delete</button>"+"</div>";
}
}
 

form.onsubmit = function(e){
e.preventDefault();

let title = document.getElementById("title").value;
let mood = document.getElementById("mood").value;
let description = document.getElementById("description").value;
let imageFile = document.getElementById("image").files[0];
let reader = new FileReader();
reader.onload = function(){
let newGame = {
title:title,
mood:mood,
image:reader.result,
description:description
}
games.push(newGame);
localStorage.setItem("games",JSON.stringify(games));
showgamedetails(); 
form.reset();
} 

if(imageFile){
reader.readAsDataURL(imageFile);
}
}

function deleteGame(index){
games.splice(index,1);
localStorage.setItem("games",JSON.stringify(games));
showgamedetails();
} 
showgamedetails();