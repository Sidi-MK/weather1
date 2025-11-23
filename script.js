async function getWeather() {
  let city = document.getElementById("city").value;

  if (city === "") return;

  let apiKey = "543ef7b8dc5a7760403201997822a61e";
  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    let res = await fetch(url);
    let data = await res.json();

    document.getElementById("name").textContent = data.name;
    document.getElementById("temp").textContent = data.main.temp + "°C";
    document.getElementById("desc").textContent = data.weather[0].description;

    let main = data.weather[0].main.toLowerCase();
    let icon = document.getElementById("weatherIcon");

    // MATCH CONDITIONS TO ICONS
    if (main === "clear") icon.src = "images/sun.png";
    else if (main === "clouds") icon.src = "images/clouds.png";
    else if (main === "rain" || main === "drizzle") icon.src = "images/rain.png";
    else if (main === "snow") icon.src = "images/snow.png";
    else if (main === "mist" || main === "fog" || main === "haze" || main === "smoke") 
      icon.src = "images/fog.png";
    else 
      icon.src = "images/wind.png";  // fallback

    icon.style.display = "block";

  } catch (err) {
    document.getElementById("name").textContent = "City not found";
    document.getElementById("temp").textContent = "—";
    document.getElementById("desc").textContent = "";
    document.getElementById("weatherIcon").style.display = "none";
  }
}
