const userInp = document.querySelector("#cityInput")
const searchBtn = document.querySelector("#searchBtn")
const weatherIcon = document.querySelector(".weather-icon")
const temperature = document.querySelector(".temperture")
const showCity = document.querySelector(".city")
const humidity = document.querySelector(".humidity")
const wind = document.querySelector(".wind")
const statusText = document.querySelector(".status")

// const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`





async function weatherData(city) {
    statusText.textContent = ""
    let apiKey = "726b0f4933d2d46c10d698558703b6ce"
    try{
        let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        if(!response.cod === 200){
            throw new Error('City not found or API error')
        }
        let data = await response.json()
        // console.log(data);
        let iconCode = data.weather[0].icon
        let iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`
        weatherIcon.src = iconUrl
        temperature.textContent = data.main.feels_like
        showCity.textContent = data.name
        humidity.textContent = data.main.humidity
        wind.textContent = data.wind.speed
    } catch (error) {
        statusText.textContent = error.msg
    }
    
}
searchBtn.addEventListener("click", function () {
    let city = userInp.value.trim()

    if(city === ""){
        statusText.textContent = "City not found!"
        return
    }

    weatherData(city)
})


// weatherData()






// const userInp = document.querySelector("#cityInput");
// const searchBtn = document.querySelector("#searchBtn");
// const weatherIcon = document.querySelector(".weather-icon");
// const temperature = document.querySelector(".temp");
// const showCity = document.querySelector(".city");
// const humidityText = document.querySelector(".value"); // HTML ke mutabiq class check karein
// const windText = document.querySelectorAll(".value")[1]; // Dusra detail column

// async function weatherData(city) {
//     let apiKey = "726b0f4933d2d46c10d698558703b6ce";
    
//     try {
//         let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        
//         // Agar response sahi nahi hai (e.g. 404 ya 401)
//         if (!response.ok) {
//             alert("City not found or API error!");
//             return;
//         }

//         let data = await response.json();

//         // UI Update Karein
//         temperature.textContent = Math.round(data.main.temp) + "°C";
//         showCity.textContent = data.name;
        
//         // Indexing ya specific classes use karein (details section ke liye)
//         document.querySelector(".details .col:nth-child(1) .value").textContent = data.main.humidity + "%";
//         document.querySelector(".details .col:nth-child(2) .value").textContent = data.wind.speed + " km/h";

//         // Icon update karein
//         let iconCode = data.weather[0].icon;
//         weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

//     } catch (error) {
//         console.log("Error fetching data:", error);
//     }
// }

// // Button Click Listener
// searchBtn.addEventListener("click", function () {
//     let city = userInp.value.trim();
//     if (city === "") {
//         alert("Please enter a city name");
//         return;
//     }
//     weatherData(city);
// });

// // Default call (Optional: Page load par Karachi ka weather dikhane ke liye)
// weatherData("Karachi");


