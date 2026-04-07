console.log("welcome to weather project...");

let input = document.querySelector("#cityInput");
let place;

let searchBtn = document.querySelector("#searchBtn");
searchBtn.addEventListener("click", searchCity);


let p_location = document.querySelector("#location");
let p_region = document.querySelector("#region");
let h1_temp = document.querySelector("#tempreature");
let p_humidity = document.querySelector("#humidity");
let w_icon = document.querySelector("#weatherIcon");
let p_wind = document.querySelector("#wind");
let p_pressure = document.querySelector("#pressure");
let p_feelslike = document.querySelector("#feels-like");
let h4_status = document.querySelector("#status");



async function searchCity(){
    let place = input.value;
    console.log(place);


    let url = `http://api.weatherapi.com/v1/current.json?key=512e88282f004f30bf8181925250308&q=${place}`;

    console.log(url);

    async function getWeatherData(){
        let response = await fetch(url);
        let data = await response.json();

        return await data;
    }

    let weatherData = await getWeatherData();
    console.log(weatherData);
    console.log(weatherData.current.condition.text);
    console.log(weatherData.current.temp_c);
    console.log(weatherData.current.humidity);
    console.log(weatherData.current.wind_kph);
    console.log(weatherData.current.pressure_mb);
    console.log(weatherData.current.feelslike_c);

    console.log(weatherData.current.condition.icon);



    h4_status.innerText = `${weatherData.current.condition.text}`

    p_location.innerText = `📍${weatherData.location.name}📍`;

    p_region.innerText = `📍${weatherData.location.region}📍`;

    h1_temp.innerText = `${weatherData.current.temp_c} °C`;

    p_humidity.innerText = `💧  Humidity: ${weatherData.current.humidity}%`;

    p_wind.innerText = `🌬️  Wind: ${weatherData.current.wind_kph} km/h `;

    p_pressure.innerText = `🌡️  Pressure : ${weatherData.current.pressure_mb} hPa`;

    p_feelslike.innerText = `🕐  Feels Like: ${weatherData.current.feelslike_c}°C`;

    w_icon.setAttribute("src", `${weatherData.current.condition.icon}`);

    
    


    
}

// let url = "http://api.weatherapi.com/v1/current.json?key=512e88282f004f30bf8181925250308&q=indore";


// async function getWeatherData() {
//     // let response = await fetch(url);

//     let data = await response.json();
//     console.log("your data bhai :", data);
    
// }

// getWeatherData();
 

