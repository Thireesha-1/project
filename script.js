async function getWeather() {
  const city = document.getElementById('cityInput').value;

  if (!city) {
    alert('Please enter a city in New Jersey.');
    return;
  }

  try {
    const response = await fetch(`/weather?city=${city}`);
    const data = await response.json();

    if (data.error) {
      document.getElementById('weatherResult').innerHTML = `<p>Error: ${data.error}</p>`;
      return;
    }

    displayWeather(data);
  } catch (error) {
    document.getElementById('weatherResult').innerHTML = `<p>Unexpected Error</p>`;
  }
}

function displayWeather(data) {
  const weatherHTML = `
    <h2>${data.name}, NJ</h2>
    <p><strong>Temperature:</strong> ${data.main.temp} °F</p>
    <p><strong>Weather:</strong> ${data.weather[0].description}</p>
    <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
    <p><strong>Wind:</strong> ${data.wind.speed} mph</p>
  `;
  document.getElementById('weatherResult').innerHTML = weatherHTML;
}
