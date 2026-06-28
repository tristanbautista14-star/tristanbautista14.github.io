function updateClock(){

const now = new Date();

let hour = now.getHours();
let minute = now.getMinutes();
let second = now.getSeconds();

const dayNames = [
"Sunday",
"Monday",
"Tuesday",
"Wednesday",
"Thursday",
"Friday",
"Saturday"
];

const monthNames = [
"January",
"February",
"March",
"April",
"May",
"June",
"July",
"August",
"September",
"October",
"November",
"December"
];

let greeting = "";

if(hour < 12){

greeting = "🌅 Good Morning";

}
else if(hour < 18){

greeting = "☀️ Good Afternoon";

}
else{

greeting = "🌙 Good Evening";

}

document.getElementById("greeting").textContent = greeting;

hour = String(hour).padStart(2,"0");
minute = String(minute).padStart(2,"0");
second = String(second).padStart(2,"0");

document.getElementById("clock").textContent =
`${hour}:${minute}:${second}`;

document.getElementById("date").textContent =
`${dayNames[now.getDay()]}, ${monthNames[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;

}

updateClock();

setInterval(updateClock,1000);