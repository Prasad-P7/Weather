
import React, { useState } from 'react';
import axios from 'axios';
import './App.css'

export default function Weather() {

    const [city,setCity]= useState("");

    const [error, setError] = useState("");

    
    let [weather,setWeather] = useState(null)

    let handleCityChange=(event)=>{
        setCity(event.target.value)
    }

    const fetchWeather=async()=>{
        try{

            setError("");               
            const response =await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${'API_KEY'}`)
            setWeather(response)
        }
        catch(error){
                console.log("Error fetching Weather data",error)
                setError("Please enter a correct city name");
                setWeather(null);
        }
    }

   

    let handleClick=()=>{
        if (!city) {
        alert("Please enter a city name");
        return;
        }

       
        fetchWeather();
    }

  return (
    
    <div className='weather-container'>
        <h2>Weather App</h2>
      <input type='text' placeholder='Enter City Name' value={city} onChange={handleCityChange} required/>

      <button onClick={handleClick}>Get Weather</button>

      {error && <p>{error}</p>}

    
      {weather && <>
        <div className='weather-info'>
            <h3>{weather.data.name}</h3>
            <p>Temp is {weather.data.main.temp}</p>
            <p>{weather.data.weather[0].description}</p>
             
        </div>
      </>}
    </div>
  )
}

