import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Scatter, ComposedChart } from 'recharts'
import './ChartDisplay.css'

function ChartDisplay({ lightIntensity, co2Concentration, temperature, selectedFactor, bubbleCount }) {
  
  // 각 요인에 따른 광합성 데이터 생성 (개선된 과학적 모델)
  const generateChartData = () => {
    let data = []
    
    if (selectedFactor === 'light') {
      // 빛 세기에 따른 광합성량 (로그 곡선 → 포화)
      for (let i = 0; i <= 100; i += 2) {
        let lightEffect
        if (i < 60) {
          lightEffect = Math.log(i + 1) / Math.log(61) * 100
        } else {
          lightEffect = 100 // 포화점
        }
        
        let co2Effect
        if (co2Concentration < 70) {
          co2Effect = Math.log(co2Concentration + 1) / Math.log(71) * 100
        } else {
          co2Effect = 100
        }
        
        const optimalTemp = 25
        const tempDiff = Math.abs(temperature - optimalTemp)
        const tempEffect = 100 * Math.exp(-(tempDiff * tempDiff) / 200)
        
        const rate = (lightEffect * 0.4 + co2Effect * 0.3 + tempEffect * 0.3)
        const bubbles = Math.round(10 + (rate / 100) * 70)
        
        data.push({
          x: i,
          y: bubbles
        })
      }
    } else if (selectedFactor === 'co2') {
      // CO2 농도에 따른 광합성량 (로그 곡선 → 포화)
      for (let i = 0; i <= 100; i += 2) {
        let lightEffect
        if (lightIntensity < 60) {
          lightEffect = Math.log(lightIntensity + 1) / Math.log(61) * 100
        } else {
          lightEffect = 100
        }
        
        let co2Effect
        if (i < 70) {
          co2Effect = Math.log(i + 1) / Math.log(71) * 100
        } else {
          co2Effect = 100 // 포화점
        }
        
        const optimalTemp = 25
        const tempDiff = Math.abs(temperature - optimalTemp)
        const tempEffect = 100 * Math.exp(-(tempDiff * tempDiff) / 200)
        
        const rate = (lightEffect * 0.4 + co2Effect * 0.3 + tempEffect * 0.3)
        const bubbles = Math.round(10 + (rate / 100) * 70)
        
        data.push({
          x: i,
          y: bubbles
        })
      }
    } else {
      // 온도에 따른 광합성량 (대칭적인 종 모양)
      for (let i = 0; i <= 40; i += 1) {
        let lightEffect
        if (lightIntensity < 60) {
          lightEffect = Math.log(lightIntensity + 1) / Math.log(61) * 100
        } else {
          lightEffect = 100
        }
        
        let co2Effect
        if (co2Concentration < 70) {
          co2Effect = Math.log(co2Concentration + 1) / Math.log(71) * 100
        } else {
          co2Effect = 100
        }
        
        const optimalTemp = 25
        const tempDiff = Math.abs(i - optimalTemp)
        const tempEffect = 100 * Math.exp(-(tempDiff * tempDiff) / 200)
        
        const rate = (lightEffect * 0.4 + co2Effect * 0.3 + tempEffect * 0.3)
        const bubbles = Math.round(10 + (rate / 100) * 70)
        
        data.push({
          x: i,
          y: bubbles
        })
      }
    }
    
    return data
  }

  const chartData = generateChartData()

  const getAxisLabel = () => {
    if (selectedFactor === 'light') return '빛 세기 (%)'
    if (selectedFactor === 'co2') return 'CO₂ 농도 (%)'
    return '온도 (°C)'
  }

  const getCurrentValue = () => {
    if (selectedFactor === 'light') return lightIntensity
    if (selectedFactor === 'co2') return co2Concentration
    return temperature
  }

  return (
    <div className="chart-display">
      <h2>광합성량 분석</h2>
      
      {/* 현재 광합성량 표시 - 수조 디자인 */}
      <div className="bubble-display aquarium">
        <div className="bubble-header">
          <h3>🌿 광합성 수조</h3>
          <div className="bubble-count">{bubbleCount}개</div>
        </div>
        
        {/* 빛 효과 (넓은 스포트라이트 하나) */}
        <div 
          className="spotlight" 
          style={{ 
            opacity: lightIntensity / 120,
            background: `radial-gradient(ellipse at top, 
              rgba(255, 255, 200, ${lightIntensity / 100 * 0.6}) 0%, 
              rgba(255, 255, 150, ${lightIntensity / 100 * 0.3}) 40%, 
              transparent 70%)`
          }}
        />
        
        <div className="aquarium-container">
          {/* 수조 안 식물 */}
          <div className="plant-container">
            <div className="plant">
              <div className="stem"></div>
              <div className="leaf leaf-left"></div>
              <div className="leaf leaf-right"></div>
              <div className="leaf leaf-center"></div>
              <div className="roots">
                <div className="root root-1"></div>
                <div className="root root-2"></div>
                <div className="root root-3"></div>
              </div>
            </div>
          </div>
          
          {/* 기포 애니메이션 */}
          <div className="bubble-animation">
            {Array.from({ length: Math.min(Math.ceil(bubbleCount / 2.5), 35) }).map((_, index) => (
              <div
                key={index}
                className="bubble"
                style={{
                  left: `${35 + Math.random() * 30}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2.5 + Math.random() * 2}s`,
                  width: `${8 + Math.random() * 8}px`,
                  height: `${8 + Math.random() * 8}px`
                }}
              />
            ))}
          </div>
        </div>

        <div className="photosynthesis-info">
          <div className="info-item">
            <span className="info-label">☀️ 빛</span>
            <span className="info-value">{lightIntensity}%</span>
          </div>
          <div className="info-item">
            <span className="info-label">💨 CO₂</span>
            <span className="info-value">{co2Concentration}%</span>
          </div>
          <div className="info-item">
            <span className="info-label">🌡️ 온도</span>
            <span className="info-value">{temperature}°C</span>
          </div>
        </div>
      </div>

      {/* 상관관계 그래프 */}
      <div className="chart-container">
        <h3>📊 {getAxisLabel()} vs 광합성량 그래프</h3>
        
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis 
              dataKey="x" 
              label={{ value: getAxisLabel(), position: 'insideBottom', offset: -10 }}
              stroke="#666"
            />
            <YAxis 
              label={{ value: '기포 수 (개)', angle: -90, position: 'insideLeft' }}
              stroke="#666"
              domain={[0, 80]}
              ticks={[0, 20, 40, 60, 80]}
            />
            <Tooltip 
              contentStyle={{ 
                background: 'rgba(255, 255, 255, 0.95)',
                border: '2px solid #667eea',
                borderRadius: '8px'
              }}
              formatter={(value) => [`${value}개`, '기포 수']}
              labelFormatter={(label) => `${getAxisLabel().split(' ')[0]}: ${label}`}
            />
            <Line 
              type="monotone" 
              dataKey="y" 
              stroke="#667eea" 
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6 }}
            />
            
            {/* 현재 값 표시 - 빨간 점 */}
            <Scatter
              name="현재 값"
              data={[{ x: getCurrentValue(), y: bubbleCount }]}
              fill="#ff4444"
              stroke="white"
              strokeWidth={3}
              r={8}
            />
          </ComposedChart>
        </ResponsiveContainer>

        <div className="current-point-label">
          🔴 현재 값: {getCurrentValue()}{selectedFactor === 'temperature' ? '°C' : '%'} → {bubbleCount}개
        </div>
      </div>
    </div>
  )
}

export default ChartDisplay

