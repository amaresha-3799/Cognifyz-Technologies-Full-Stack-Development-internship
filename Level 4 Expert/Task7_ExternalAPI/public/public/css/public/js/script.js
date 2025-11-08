const btn = document.getElementById("getWeatherBtn");
const input = document.getElementById("cityInput");
const weatherBox = document.getElementById("weatherBox");
const errorBox = document.getElementById("errorBox");

btn.addEventListener("click", async () => {
  const city = input.value.trim();
  if (!city) {
    errorBox.textContent = "Please enter a city name.";
    return;
  }
  errorBox.textContent = "";
  weatherBox.classList.add("hidden");

  try {
    const res = await fetch(`/api/weather/${city}`);
    const data = await res.json();

    if (data.error) {
      errorBox.textContent = data.error;
      return;
    }

    document.getElementById("cityName").textContent = `${data.city}, ${data.country}`;
    document.getElementById("weatherIcon").src = data.icon;
    document.getElementById("description").textContent = data.description;
    document.getElementById("temp").textContent = `🌡️ ${data.temperature} °C`;
    document.getElementById("humidity").textContent = `💧 Humidity: ${data.humidity}%`;

    weatherBox.classList.remove("hidden");
  } catch (err) {
    errorBox.textContent = "Error fetching data. Try again!";
  }
});
