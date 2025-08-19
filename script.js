const apiKey = "7ba9cbcfb3a7bd7d27d7b6cec328da5d";

async function getWeather() {
    const city = document.getElementById("cityInput").value;

    //Current Weather Details
    const currentWeather = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
    const currentData = await currentWeather.json();
    document.getElementById("currentWeather").innerHTML = `
    ${currentData.name}: ${currentData.main.temp}C, ${currentData.weather[0].description}
    `;

    //ForeCast Weather
    const forecastWeather= await fetch(  `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`);
    const forecastData = await forecastWeather.json();
    const forecastContainer = document.getElementById("forecast");
    forecastContainer.innerHTML = "";

    const dailyForecast = forecastData.list.filter(item => item.dt_txt.includes("12:00:00"));
    dailyForecast.forEach(day => {
    const date = new Date(day.dt_txt).toDateString();

    forecastContainer.innerHTML +=`
    <div>
    <strong>${date}</strong><br>
     ${day.main.temp}C<br>
     ${day.weather[0].description}
     </div>
    `;
    })
}
