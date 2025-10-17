const input = document.getElementById("search");
const btn = document.getElementById("submit");
const forecastContainer = document.getElementById("forecast");

btn.addEventListener('click', function () {
  if (input.value.trim() !== "") {
    fetchWeather(input.value);
  }
});

async function fetchWeather(city) {
  try {
    const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=0e93f071c8394387af9212425242206&q=${city}&days=3`);
    const data = await response.json();
    displayData(data);
  } catch (error) {
    console.error("Error fetching weather:", error);
  }
}

function displayData(data) {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  let html = "";

  data.forecast.forecastday.forEach((day, index) => {
    const date = new Date(day.date);
    html += `
      <div class="col-md-4">
        <div class="${index === 1 ? 'cast-2' : 'cast'}">
          <div class="text-center mb-3">
            <h5>${days[date.getDay()]}</h5>
            <p>${day.date}</p>
          </div>
          <div class="text-center">
            <img src="https:${day.day.condition.icon}" alt="Weather icon">
            <h4 class="mt-2">${day.day.avgtemp_c}°C</h4>
            <p class="text-primary">${day.day.condition.text}</p>
            <p class="text-secondary">${data.location.name}</p>
          </div>
        </div>
      </div>
    `;
  });

  forecastContainer.innerHTML = html;
}

// Load default on start
fetchWeather("Cairo");
