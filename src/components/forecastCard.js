import React from 'react'
const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]

export default function ForecastCard({ forecasts = [], units = 'C', iconMap = {} }) {
  const formatDate = (d) => {
    if (!(d instanceof Date)) return ''
    return `${monthNames[d.getMonth()]} ${d.getDate()}`
  }

  const toUnits = (tempC) => {
    if (tempC == null) return '--'
    return units === 'C' ? Math.round(tempC) : Math.round((tempC * 9/5) + 32)
  }

  if (!forecasts || forecasts.length === 0) {
    return (
      <div className="forecast-card" style={{color:'wheat', padding:12}}>
        <p style={{margin:0, textAlign:'center'}}>No forecast available</p>
      </div>
    )
  }

  return (
    <div className="weather-card">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8}}>
        <strong >5-day Forecast</strong>
        <span style={{color:'#9aa6b2', fontSize:12}}>Daily avg temps</span>
      </div>

      <div style={{display:'flex', gap:10, overflowX:'auto'}}>
        {forecasts.map((f, idx) => {
          const iconSrc = iconMap && iconMap[f.weatherMain] ? iconMap[f.weatherMain] : null
          return (
            <div key={idx} style={{
              minWidth:92,
              background:'rgba(255,255,255,0.02)',
              padding:10,
              borderRadius:10,
              textAlign:'center',
              color:'wheat'
            }}>
              <div style={{fontSize:13, color:'#adadadff'}}>{formatDate(f.date)}</div>
              {iconSrc ? <img src={iconSrc} alt={f.weatherDesc} style={{width:48, height:48, objectFit:'contain', margin:'8px auto'}} /> : <div style={{height:48}}/>}
              <div style={{fontSize:16, fontWeight:700}}>{toUnits(f.tempC)}°</div>
              <div style={{fontSize:12, color:'#adadadff'}}>{f.weatherDesc || ''}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}