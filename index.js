const a = document.querySelector(".wh1")
const b = document.querySelector(".wh2")
const c = document.querySelector(".wh3")
const d = document.querySelector(".wh4")
const e = document.querySelector(".wh5")

const API_KEY = "e1b06d6f9fadc63c18af485ecd8eee4a";

// ob-havo olish funksiyasi
function getWeather(city, element) {
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.cod === 200) {
                element.textContent = data.main.temp + "°C";
            } else {
                element.textContent = "Topilmadi";
            }
        })
        .catch(() => {
            element.textContent = "Xato";
        });
}

// shaharlar bo‘yicha chaqiramiz
getWeather("Tashkent", a);
getWeather("London", b);
getWeather("Moscow", c);
getWeather("New York", d);
getWeather("Dubai", e);
