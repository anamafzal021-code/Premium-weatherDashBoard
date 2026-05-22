const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const cityName = document.getElementById("cityName");
const weatherIcon = document.getElementById("weatherIcon");
const tempDisplay = document.getElementById("tempDisplay");
const weatherDesc = document.getElementById("weatherDesc");
const humidityCard = document.getElementById("humidityCard");
const humidityDisplay = document.getElementById("humidityDisplay");
const windCard = document.getElementById("windCard");
const winddisplay = document.getElementById("windDisplay");

const apiKey = "dadc003ff11f80852283de4dc40b75b5";

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city === "") {
        alert("Please enter a city name!");
        return;
    }
    getweather(city);
});

const getweather = async (city) => {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        if (!response.ok) throw new Error("No weather found..");

        const data = await response.json();
        console.log("City ka Data:", data);

        // UI update 
        cityName.innerText = data.name;
        
         
        const iconCode = data.weather[0].icon;
         
        weatherIcon.innerText = getCustomIcon(iconCode);
        
        tempDisplay.innerText = Math.round(data.main.temp); 
        weatherDesc.innerText = data.weather[0].description;
        
        humidityCard.style.display = "flex";
        humidityDisplay.innerText = `${data.main.humidity}%`;
        
        windCard.style.display = "flex";
        winddisplay.innerText = `${data.wind.speed} m/s`;
    } 
    catch (er) {
        console.log(er);
        alert("City not found! Please try again!");
    }
};

// helper function  
 function getCustomIcon(code) {
    const icons = {
        "01d": "☀️", // Clear sky day
        "01n": "🌙", // Clear sky night
        "02d": "⛅", // Few clouds day
        "02n": "☁️", // Few clouds night
        "03d": "☁️", // Scattered clouds
        "03n": "☁️",
        "04d": "☁️", // Broken clouds
        "04n": "☁️",
        "09d": "🌧️", // Shower rain
        "09n": "🌧️",
        "10d": "🌦️", // Rain day
        "10n": "🌧️", // Rain night
        "11d": "⛈️", // Thunderstorm
        "11n": "⛈️",
        "13d": "❄️", // Snow
        "13n": "❄️",
        "50d": "🌫️", // Fog / Haze (Karachi ke liye perfect!)
        "50n": "🌫️"
    };
    return icons[code] || "☀️"; // default Sun
}