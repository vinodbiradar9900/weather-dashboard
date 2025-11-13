const apiKey = "YOUR_API_KEY"; // Replace with your OpenWeatherMap API key
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${"46c82643c427ffc6e6884e134de4eb73"}`;
  
  const response = await fetch(url);
  const data = await response.json();

  if (data.cod === "404") {
    alert("City not found!");
    return;
  }

  document.getElementById("cityName").textContent = data.name;
  document.getElementById("temperature").textContent = `${Math.round(data.main.temp)}°C`;
  document.getElementById("humidity").textContent = `${data.main.humidity}%`;
  document.getElementById("wind").textContent = `${data.wind.speed} km/h`;
  document.getElementById("description").textContent = data.weather[0].description;
  
  const icon = data.weather[0].icon;
  document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  setBackground(data.weather[0].main);
}

function setBackground(condition) {
  const body = document.body;

  if (condition === "Clear") {
    body.style.background = "linear-gradient(135deg, #4f46e5, #4f46e5)";
  } else if (condition === "Clouds") {
    body.style.background = "linear-gradient(135deg, #4f46e5, #4f46e5)";
  } else if (condition === "Rain") {
    body.style.background = "linear-gradient(135deg, #4f46e5, #4f46e5)";
  } else if (condition === "Thunderstorm") {
    body.style.background = "linear-gradient(135deg, #4f46e5, #4f46e5)";
  } else {
    body.style.background = "linear-gradient(135deg, #4f46e5, #3b82f6)";
  }
}

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) getWeather(city);
});
