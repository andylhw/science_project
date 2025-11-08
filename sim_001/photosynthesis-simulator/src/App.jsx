import { useState, useEffect } from 'react'
import Thermometer from './components/Thermometer'
import ControlPanel from './components/ControlPanel'
import ChartDisplay from './components/ChartDisplay'
import './App.css'

function App() {
  // 상태 관리
  const [lightIntensity, setLightIntensity] = useState(50) // 0-100
  const [co2Concentration, setCo2Concentration] = useState(50) // 0-100
  const [temperature, setTemperature] = useState(25) // 0-40°C
  const [selectedFactor, setSelectedFactor] = useState('light') // 'light', 'co2', 'temperature'
  const [bubbleCount, setBubbleCount] = useState(0)

  // 광합성량 계산 함수 (개선된 과학적 모델)
  useEffect(() => {
    const calculatePhotosynthesis = () => {
      // 빛 효과 (로그 곡선 → 포화점에서 일정하게 유지)
      // 60% 이상에서 포화
      let lightEffect
      if (lightIntensity < 60) {
        lightEffect = Math.log(lightIntensity + 1) / Math.log(61) * 100
      } else {
        lightEffect = 100 // 포화점 도달 후 일정
      }

      // 이산화탄소 효과 (로그 곡선 → 포화점에서 일정하게 유지)
      // 70% 이상에서 포화
      let co2Effect
      if (co2Concentration < 70) {
        co2Effect = Math.log(co2Concentration + 1) / Math.log(71) * 100
      } else {
        co2Effect = 100 // 포화점 도달 후 일정
      }

      // 온도 효과 (종 모양 곡선 - 대칭적)
      const optimalTemp = 25
      const tempDiff = Math.abs(temperature - optimalTemp)
      // 가우스 함수로 대칭적인 종 모양 곡선
      const tempEffect = 100 * Math.exp(-(tempDiff * tempDiff) / 200)

      // 전체 광합성량 계산 (각 요인의 가중 평균)
      const photosynthesisRate = (lightEffect * 0.4 + co2Effect * 0.3 + tempEffect * 0.3)
      
      // 기포 수로 변환 (10-80개 범위로 차이를 명확하게)
      const bubbles = Math.round(10 + (photosynthesisRate / 100) * 70)
      setBubbleCount(bubbles)
    }

    calculatePhotosynthesis()
  }, [lightIntensity, co2Concentration, temperature])

  return (
    <div className="app">
      <header className="app-header">
        <h1>🌿 광합성 시뮬레이터</h1>
        <p>빛, 이산화탄소, 온도를 조절하여 광합성량을 관찰해보세요</p>
      </header>

      <div className="simulator-container">
        {/* 왼쪽: 온도계 */}
        <div className="left-panel">
          <Thermometer temperature={temperature} />
        </div>

        {/* 중간: 제어 패널 */}
        <div className="center-panel">
          <ControlPanel
            lightIntensity={lightIntensity}
            co2Concentration={co2Concentration}
            temperature={temperature}
            selectedFactor={selectedFactor}
            setLightIntensity={setLightIntensity}
            setCo2Concentration={setCo2Concentration}
            setTemperature={setTemperature}
            setSelectedFactor={setSelectedFactor}
          />
        </div>

        {/* 오른쪽: 그래프 및 광합성량 표시 */}
        <div className="right-panel">
          <ChartDisplay
            lightIntensity={lightIntensity}
            co2Concentration={co2Concentration}
            temperature={temperature}
            selectedFactor={selectedFactor}
            bubbleCount={bubbleCount}
          />
        </div>
      </div>
    </div>
  )
}

export default App

