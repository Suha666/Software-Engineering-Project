const recommendbutton=document.getElementById("showrecommendations");
const moodselection=document.getElementById("moodlist");

const displaygame=document.getElementById("showgamedetails");
let games=JSON.parse(localStorage.getItem("games"))||[
{title:"Stardew Valley",mood:"relaxed",image:"images/stardew.jpg",description:"A calm farming and life simulator."},
{title:"Animal Crossing",mood:"relaxed",image:"images/animalcrossing.jpg",description:"Build a cozy island life."},
{title:"Abzu",mood:"relaxed",image:"images/abzu.jpg",description:"A peaceful underwater exploration game."},
{title:"Hades",mood:"excited",image:"images/hades.jpg",description:"Fast-paced roguelike combat."},
{title:"Devil May Cry 5",mood:"excited",image:"images/dmc5.jpg",description:"Stylish high-speed action combat."},
{title:"DOOM Eternal",mood:"angry",image:"images/doom.jpg",description:"Aggressive demon-slaying FPS."},
{title:"ULTRAKILL",mood:"angry",image:"images/ultrakill.jpg",description:"Fast-paced ultraviolent retro FPS."},
{title:"Journey",mood:"sad",image:"images/journey.jpg",description:"A quiet emotional adventure."},
{title:"Spiritfarer",mood:"sad",image:"images/spiritfarer.jpg",description:"A touching game about saying goodbye."},
{title:"Outer Wilds",mood:"curious",image:"images/outerwilds.jpg",description:"Explore a mysterious solar system."},
{title:"Return of the Obra Dinn",mood:"curious",image:"images/obra.jpg",description:"Solve a haunting ship mystery."},
{title:"Resident Evil 7",mood:"scared",image:"images/re7.jpg",description:"Intense survival horror."},
{title:"Amnesia: The Dark Descent",mood:"scared",image:"images/amnesia.jpg",description:"Psychological horror exploration."},
{title:"Rocket League",mood:"competitive",image:"images/rocketleague.jpg",description:"High-energy competitive car soccer."},
{title:"Valorant",mood:"competitive",image:"images/valorant.jpg",description:"Tactical competitive shooter."},
{title:"The Legend of Zelda: Breath of the Wild",mood:"adventurous",image:"images/botw.jpg",description:"Open-world exploration and discovery."},
{title:"Skyrim",mood:"adventurous",image:"images/skyrim.jpg",description:"Epic fantasy exploration RPG."},
{title:"Minecraft",mood:"creative",image:"images/minecraft.jpg",description:"Build anything you can imagine."},
{title:"House Flipper",mood:"creative",image:"images/houseflipper.jpg",description:"House-renovation simulation game."},
{title:"Super Mario 64",mood:"nostalgic",image:"images/mario64.jpg",description:"Classic 3D platforming adventure."},
{title:"The Legend of Zelda: Ocarina of Time",mood:"nostalgic",image:"images/oot.jpg",description:"One of the most iconic adventure games ever."}
]
localStorage.setItem("games",JSON.stringify(games));
recommendbutton.onclick=function(){
	
const mood=moodselection.value;
document.getElementById("recommendbutton").style.display="block";
displaygame.innerHTML="";

for(let game of games){
	if(game.mood === mood){
	displaygame.innerHTML+="<div>"+"<img src='"+game.image+"'>"+"<h3>"+game.title+"</h3>"+"<p>"+game.description+"</p>"+"</div>";
}
}
}
const adminButton=document.getElementById("admin-btn");


adminButton.onclick=function(){
const password=prompt("Enter admin password:");
if(password==="PASSWORD1234"){
window.location.href="admin.html";
}else{
alert("Wrong password!!");
}
}