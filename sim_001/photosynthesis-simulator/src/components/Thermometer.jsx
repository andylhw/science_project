import './Thermometer.css'

function Thermometer({ temperature }) {
  // 온도를 0-40°C 범위로 정규화하여 백분율로 변환
  const percentage = ((temperature - 0) / 40) * 100

  // 온도에 따른 색상 변경
  const getTemperatureColor = (temp) => {
    if (temp < 15) return '#4a90e2' // 차가움 (파란색)
    if (temp < 20) return '#50c878' // 시원함 (연두색)
    if (temp < 30) return '#ffa500' // 적정 (주황색)
    return '#ff4444' // 뜨거움 (빨간색)
  }

  const color = getTemperatureColor(temperature)

  return (
    <div className="thermometer-container">
      <h2>🌡️ 온도계</h2>
      
      <div className="thermometer">
        <div className="thermometer-scale">
          {[40, 35, 30, 25, 20, 15, 10, 5, 0].map(temp => (
            <div key={temp} className="scale-mark">
              <span className="scale-label">{temp}°C</span>
            </div>
          ))}
        </div>
        
        <div className="thermometer-tube">
          <div 
            className="thermometer-mercury"
            style={{ 
              height: `${percentage}%`,
              backgroundColor: color
            }}
          />
        </div>
        
        <div className="thermometer-bulb" style={{ backgroundColor: color }}>
          <div className="bulb-inner"></div>
        </div>
      </div>

      <div className="temperature-display">
        <div className="temp-value">{temperature}°C</div>
        <div className="temp-status">
          {temperature < 15 && '너무 낮음'}
          {temperature >= 15 && temperature < 20 && '낮음'}
          {temperature >= 20 && temperature < 30 && '적정 온도'}
          {temperature >= 30 && '높음'}
        </div>
      </div>
    </div>
  )
}

export default Thermometer

