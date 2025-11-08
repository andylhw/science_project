import './ControlPanel.css'

function ControlPanel({
  lightIntensity,
  co2Concentration,
  temperature,
  selectedFactor,
  setLightIntensity,
  setCo2Concentration,
  setTemperature,
  setSelectedFactor
}) {
  
  const factors = [
    { id: 'light', label: '빛', icon: '☀️' },
    { id: 'co2', label: 'CO₂', icon: '💨' },
    { id: 'temperature', label: '온도', icon: '🌡️' }
  ]

  return (
    <div className="control-panel">
      <h2>제어 패널</h2>
      
      {/* 요인 선택 버튼 */}
      <div className="factor-buttons">
        {factors.map(factor => (
          <button
            key={factor.id}
            className={`factor-btn ${selectedFactor === factor.id ? 'active' : ''}`}
            onClick={() => setSelectedFactor(factor.id)}
          >
            <span className="factor-icon">{factor.icon}</span>
            <span className="factor-label">{factor.label}</span>
          </button>
        ))}
      </div>

      {/* 조절 슬라이더 */}
      <div className="sliders-container">
        {/* 빛 세기 */}
        <div className="slider-group">
          <div className="slider-header">
            <label>☀️ 빛 세기</label>
            <span className="value-display">{lightIntensity}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={lightIntensity}
            onChange={(e) => setLightIntensity(Number(e.target.value))}
            className="slider light-slider"
          />
          <div className="slider-labels">
            <span>약함</span>
            <span>보통</span>
            <span>강함</span>
          </div>
        </div>

        {/* CO2 농도 */}
        <div className="slider-group">
          <div className="slider-header">
            <label>💨 이산화탄소 농도</label>
            <span className="value-display">{co2Concentration}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={co2Concentration}
            onChange={(e) => setCo2Concentration(Number(e.target.value))}
            className="slider co2-slider"
          />
          <div className="slider-labels">
            <span>낮음</span>
            <span>보통</span>
            <span>높음</span>
          </div>
        </div>

        {/* 온도 */}
        <div className="slider-group">
          <div className="slider-header">
            <label>🌡️ 온도</label>
            <span className="value-display">{temperature}°C</span>
          </div>
          <input
            type="range"
            min="0"
            max="40"
            value={temperature}
            onChange={(e) => setTemperature(Number(e.target.value))}
            className="slider temp-slider"
          />
          <div className="slider-labels">
            <span>0°C</span>
            <span>20°C</span>
            <span>40°C</span>
          </div>
        </div>
      </div>

      {/* 정보 카드 */}
      <div className="info-card">
        <h3>💡 팁</h3>
        <p>
          {selectedFactor === 'light' && '빛은 광합성의 에너지원입니다. 로그 곡선으로 증가하다가 60% 이상에서 광포화점에 도달하여 일정하게 유지됩니다.'}
          {selectedFactor === 'co2' && 'CO₂는 광합성의 원료입니다. 로그 곡선으로 증가하다가 70% 이상에서 포화되어 더 이상 증가하지 않습니다.'}
          {selectedFactor === 'temperature' && '온도는 효소 활성에 영향을 줍니다. 최적 온도(25°C)에서 가장 활발하며, 그보다 낮거나 높으면 광합성 속도가 감소합니다.'}
        </p>
      </div>
    </div>
  )
}

export default ControlPanel

