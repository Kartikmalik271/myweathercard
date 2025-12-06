import { icon } from "leaflet";
import React from "react";

export default function WeatherCard({ location, tempC, condition, humidity, wind, onToggleUnits, units = "C", loading=false ,icon=icon}) {
  if (loading) {
    return (
      <div className="weather-card" aria-busy="true" aria-live="polite">
        <div style={{height:16, width:160, background:"rgba(255,255,255,0.03)", borderRadius:8}}/>
        <div style={{display:"flex", alignItems:"center", gap:12, marginTop:12}}>
          <div style={{height:64, width:64, background:"rgba(255,255,255,0.02)", borderRadius:12}}/>
          <div style={{flex:1}}>
            <div style={{height:22, width:"60%", background:"rgba(255,255,255,0.03)", borderRadius:8}}/>
            <div style={{height:14, width:"40%", background:"rgba(255,255,255,0.02)", borderRadius:8, marginTop:8}}/>
          </div>
        </div>
      </div>
    );
  }

  const temp = units === "C" ? Math.round(tempC) : Math.round((tempC * 9/5) + 32);

  return (
    <div className="weather-card" role="region" aria-label={`Weather for ${location}`}>
      <div className="card-header">
        <div>
          <div className="location">{location}</div>
          <div className="sub">{condition}</div>
        </div>
        <div className="controls">
          <button className="btn" onClick={onToggleUnits} aria-pressed={units === "F"} title="Toggle units">
            {units === "C" ? "°C" : "°F"}
          </button>
        </div>
      </div>

      <div className="temp">
        <div className="value">{temp}</div>
        <div className="unit">°{units}</div>
          <img width="135" height="84" viewBox="0 0 34 34" aria-hidden style={{opacity:0.86}} src={icon} alt="icon"/>
      </div>

      <div className="details">
        <div>Humidity: <strong>{humidity}%</strong></div>
        <div>Wind: <strong>{wind} km/h</strong></div>
        <div className="sub">Updated: <time>{new Date().toLocaleTimeString()}</time></div>
      </div>
    </div>
  );
}