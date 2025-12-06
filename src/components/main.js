import React, { useState } from 'react'
import clouds from '../assets/img/Mostly Cloudy-4x.png'
import fog from '../assets/img/Fog-4x.png'
import thunder from '../assets/img/Severe Thunderstorm-4x.png'
import drizz from '../assets/img/Drizzle-3x.png'
import rain from '../assets/img/Rain-4x.png'
import snow from '../assets/img/Snow-4x.png'
import dust from '../assets/img/Dust-4x.png'
import tornado from '../assets/img/Tornado-4x.png'
import hail from '../assets/img/Hail-4x.png'
import haze from '../assets/img/Haze-4x.png'
import Sunny from '../assets/img/Mostly Sunny-4x.png'
import Graphs from './graphs'
import WeatherCard from './weatherCard'
import ForecastCard from './forecastCard' // new import

const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]

const iconMap = {
  "Clouds": clouds,
  "Clear": Sunny,
  "Haze": haze,
  "Hail": hail,
  "Fog": fog,
  "Tornado": tornado,
  "Dust": dust,
  "Snow": snow,
  "Rain": rain,
  "Drizzle": drizz,
  "Thunderstorm": thunder
}

const computeDailyForecasts = (list = [], count = 5) => {
  // group entries by YYYY-MM-DD
  const groups = {}
  list.forEach(item => {
    const d = new Date(item.dt * 1000)
    const key = d.toISOString().slice(0,10)
    groups[key] = groups[key] || []
    groups[key].push(item)
  })

  const keys = Object.keys(groups).sort()
  const todayKey = new Date().toISOString().slice(0,10)
  const futureKeys = keys.filter(k => k !== todayKey)
  const selected = futureKeys.slice(0, count)

  return selected.map(k => {
    const arr = groups[k]
    const avgTemp = arr.reduce((s, i) => s + (i.main && i.main.temp || 0), 0) / arr.length
    const mid = arr[Math.floor(arr.length / 2)]
    const weather = mid && mid.weather && mid.weather[0]
    return {
      date: new Date(k),
      tempC: avgTemp,
      weatherMain: weather && weather.main,
      weatherDesc: weather && weather.description
    }
  })
}

const Main = (props) => {
  const [units, setUnits] = useState('C')
  const toggleUnits = () => setUnits(u => u === 'C' ? 'F' : 'C')

  const data = props.data
  const list0 = data && data.list && data.list[0]
  const coord = data && data.city && data.city.coord
  const now = new Date()
  const day = now.getDate()
  const mth = monthNames[now.getMonth()]

  if (!list0) {
    return (
      <div className='col-12 p-4'>
        <p style={{textAlign: 'center', color: 'wheat'}}>Loading weather...</p>
      </div>
    )
  }

  const weatherMain = list0.weather && list0.weather[0] && list0.weather[0].main
  const weatherDesc = list0.weather && list0.weather[0] && list0.weather[0].description
  const icon = iconMap[weatherMain] || fog

  const tempC = list0.main && list0.main.temp
  const feelsLike = list0.main && list0.main.feels_like
  const tempMin = list0.main && list0.main.temp_min
  const tempMax = list0.main && list0.main.temp_max
  const humidity = list0.main && list0.main.humidity
  const windSpeed = list0.wind && list0.wind.speed
  const location = props.city || 'Unknown'

  const forecasts = computeDailyForecasts(data && data.list, 5)

  return (
    <div className='col-12'>
      <div className='row'>
        <div className='MainWindow col-12 col-md-6 p-5 mt-3'>
          <WeatherCard
            location={`${location.toUpperCase()}`}
            tempC={tempC}
            condition={weatherDesc}
            humidity={humidity}
            wind={windSpeed}
            icon={icon}
            date={`${mth}, ${day}`}
            units={units}
            onToggleUnits={toggleUnits}
            feelsLike={feelsLike}
            tempMin={tempMin}
            tempMax={tempMax}
          />

          <div style={{marginTop: 18}}>
            <ForecastCard
              forecasts={forecasts}
              units={units}
              iconMap={iconMap}
            />
          </div>
        </div>

        <div className='main-graph col-12 col-md-6'>
          <Graphs data={coord}/>
        </div>
      </div>
    </div>
  )
}
export default Main