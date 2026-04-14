const apiKey = "5b4c6f9d39b01439ae6209ebb258a8f8";


// SEARCH CITY WEATHER
async function getWeather() {

const city = document.getElementById("searchCity").value;

if(city === ""){
alert("Please enter a city name");
return;
}

const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

try{

const response = await fetch(url);
const data = await response.json();

if(data.cod !== 200){
alert("City not found");
return;
}

document.getElementById("cityName").innerText = data.name;
document.getElementById("temp").innerText = data.main.temp;
document.getElementById("feels").innerText = data.main.feels_like;
document.getElementById("humidity").innerText = data.main.humidity;
document.getElementById("wind").innerText = data.wind.speed;

}
catch(error){
console.error("Error fetching weather:", error);
}

}



// DELHI / MUMBAI WEATHER
async function getCityWeather(city){

const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

try{

const response = await fetch(url);
const data = await response.json();

if(data.cod !== 200){
console.log("Error fetching city weather");
return;
}


if(city === "Delhi"){

document.getElementById("delhiTemp").innerText = data.main.temp;
document.getElementById("delhiHumidity").innerText = data.main.humidity;
document.getElementById("delhiWind").innerText = data.wind.speed;
document.getElementById("delhiPressure").innerText = data.main.pressure;
document.getElementById("delhiWeather").innerText = data.weather[0].main;

}


if(city === "Mumbai"){

document.getElementById("mumbaiTemp").innerText = data.main.temp;
document.getElementById("mumbaiHumidity").innerText = data.main.humidity;
document.getElementById("mumbaiWind").innerText = data.wind.speed;
document.getElementById("mumbaiPressure").innerText = data.main.pressure;
document.getElementById("mumbaiWeather").innerText = data.weather[0].main;

}

}
catch(error){
console.error("Error fetching city weather:", error);
}

}


// AUTO LOAD WEATHER WHEN PAGE OPENS
window.onload = function(){

getCityWeather("Delhi");
getCityWeather("Mumbai");

};
function updateDateTime(){

const now = new Date();

const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

const day = days[now.getDay()];

const date = now.toLocaleDateString();

const time = now.toLocaleTimeString();

document.getElementById("dateTime").innerHTML =
`${day} | ${date} | ${time}`;

}

setInterval(updateDateTime,1000);

updateDateTime();
function updateDateTime(){

const now = new Date();

const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const day = days[now.getDay()];
const date = now.getDate();
const month = months[now.getMonth()];
const year = now.getFullYear();

let hours = now.getHours();
let minutes = now.getMinutes();
let seconds = now.getSeconds();

const ampm = hours >= 12 ? "PM" : "AM";

hours = hours % 12;
hours = hours ? hours : 12;

minutes = minutes < 10 ? "0"+minutes : minutes;
seconds = seconds < 10 ? "0"+seconds : seconds;

const time = `${hours}:${minutes}:${seconds} ${ampm}`;

document.getElementById("dateTime").innerHTML =
`(${day} • ${date} ${month} ${year} • ${time})`;

}

setInterval(updateDateTime,1000);

updateDateTime();