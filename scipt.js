const apiKey = "243755629783d185ee8a064a1812790c";

async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const resultDiv = document.getElementById("weatherResult");

    if (!city) {
        resultDiv.innerHTML = "<p>Please enter a city name.</p>";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("City not found ❌");

        const data = await response.json();
        const temp = data.main.temp;
        const description = data.weather[0].description;
        const icon = data.weather[0].icon;

        resultDiv.innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <img class="weather-icon" src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Weather Icon">
            <p>🌡 Temperature: <b>${temp}°C</b></p>
            <p>☁ Condition: ${description}</p>
        `;
    } catch (error) {
        resultDiv.innerHTML = `<p>${error.message}</p>`;
    }
}
