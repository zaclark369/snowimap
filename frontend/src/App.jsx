import React, {useEffect, useRef, useState} from 'react'
import maplibregl from 'maplibre-gl'
import {computeSlopeAspect} from './lib/terrainUtils'

export default function App(){
  const mapContainer = useRef(null)
  const [analysis, setAnalysis] = useState(null)

  useEffect(()=>{
    if(!mapContainer.current) return
    const map = new maplibregl.Map({
      container: mapContainer.current,
      style: 'https://demotiles.maplibre.org/style.json',
      center: [10, 46],
      zoom: 8
    })

    map.addControl(new maplibregl.GeolocateControl({
      positionOptions: {enableHighAccuracy: true},
      trackUserLocation: true
    }))

    return ()=> map.remove()
  },[])

  // Example: run a local test calculation using a synthetic 3x3 DEM window
  function runSampleAnalysis(){
    // elevations in meters: 3x3 grid around a point
    const elev = [
      [1400, 1410, 1420],
      [1390, 1400, 1410],
      [1380, 1390, 1400]
    ]
    const cellSize = 30 // meters between samples
    const result = computeSlopeAspect(elev, cellSize)
    setAnalysis(result)
  }

  return (
    <div style={{height:'100vh', display:'flex', flexDirection:'column'}}>
      <div style={{flex:1}} id="map" ref={mapContainer} />
      <div style={{padding:8, background:'#fff', borderTop:'1px solid #ddd'}}>
        <button onClick={runSampleAnalysis}>Run sample slope/aspect</button>
        {analysis && (
          <div style={{marginTop:8}}>
            <div><strong>Slope:</strong> {analysis.slope.toFixed(2)}°</div>
            <div><strong>Aspect:</strong> {analysis.aspect.toFixed(2)}°</div>
          </div>
        )}
      </div>
    </div>
  )
}
