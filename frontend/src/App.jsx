import React, {useEffect, useRef, useState} from 'react'
import maplibregl from 'maplibre-gl'
import {computeSlopeAspect} from './lib/terrainUtils'

export default function App(){
  const mapContainer = useRef(null)
  const [analysis, setAnalysis] = useState(null)
  const [analysisPoints, setAnalysisPoints] = useState([]) // collect click results
  const [showHillshade, setShowHillshade] = useState(false)
  const [showAvalanche, setShowAvalanche] = useState(false)
  const [showAnalysisLayer, setShowAnalysisLayer] = useState(true)
  const mapRef = useRef(null)

  useEffect(()=>{
    if(!mapContainer.current) return
    const map = new maplibregl.Map({
      container: mapContainer.current,
      style: 'https://demotiles.maplibre.org/style.json',
      center: [10, 46],
      zoom: 8
    })
    mapRef.current = map
    // after load we will add analysis source and layers
    map.on('load', () => {
      map.addSource('analysis', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } })
      map.addLayer({
        id: 'analysis-circle',
        type: 'circle',
        source: 'analysis',
        paint: {
          'circle-color': [
            'interpolate', ['linear'], ['get', 'slope'],
            0, '#00f',
            30, '#ff0',
            60, '#f00'
          ],
          'circle-radius': 6
        }
      })
      map.addLayer({
        id: 'analysis-arrow',
        type: 'symbol',
        source: 'analysis',
        layout: {
          'icon-image': 'triangle-11',
          'icon-rotate': ['get', 'aspect'],
          'icon-rotation-alignment': 'map'
        },
        paint: { 'icon-color': '#000' }
      })
    })
    mapRef.current = map

    map.addControl(new maplibregl.GeolocateControl({
      positionOptions: {enableHighAccuracy: true},
      trackUserLocation: true
    }))

    // add hillshade source/layer but keep hidden until toggle
    map.on('load', () => {
      map.addSource('hillshade', {
        type: 'raster',
        tiles: ['https://tiles.wmflabs.org/hillshading/{z}/{x}/{y}.png'],
        tileSize: 256
      })
      map.addLayer({
        id: 'hillshade-layer',
        type: 'raster',
        source: 'hillshade',
        layout: { visibility: 'none' }
      })

      // add dummy avalanche GeoJSON source
      map.addSource('avalanche', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: [
            {
              type: 'Feature',
              geometry: {
                type: 'Polygon',
                coordinates: [
                  [
                    [10.0, 46.0],
                    [10.01, 46.0],
                    [10.01, 46.01],
                    [10.0, 46.01],
                    [10.0, 46.0]
                  ]
                ]
              },
              properties: { danger: 'high' }
            }
          ]
        }
      })
      map.addLayer({
        id: 'avalanche-layer',
        type: 'fill',
        source: 'avalanche',
        paint: {
          'fill-color': 'rgba(255,0,0,0.4)',
          'fill-outline-color': 'red'
        },
        layout: { visibility: 'none' }
      })
    })

    // click handler to fetch elevation grid and compute slope/aspect
    map.on('click', async (e) => {
      const {lng, lat} = e.lngLat
      try {
        const resp = await fetch(`/api/elevation-grid?lat=${lat}&lon=${lng}`)
        const data = await resp.json()
        if(data.elevations){
          const result = computeSlopeAspect(data.elevations, 30) // assume 30m
          const entry = {
            type: 'Feature',
            geometry: { type: 'Point', coordinates: [lng, lat] },
            properties: {
              slope: result.slope,
              aspect: result.aspect
            }
          }
          setAnalysis(result)
          setAnalysisPoints(prev => prev.concat(entry))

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
        <label style={{marginLeft:12}}>
          <input type="checkbox" checked={showHillshade} onChange={e=>{
            setShowHillshade(e.target.checked)
            const map = mapRef.current
            if(map){
              map.setLayoutProperty('hillshade-layer','visibility', e.target.checked ? 'visible' : 'none')
            }
          }} /> Show hillshade
        </label>
        <label style={{marginLeft:12}}>
          <input type="checkbox" checked={showAvalanche} onChange={e=>{
            setShowAvalanche(e.target.checked)
            const map = mapRef.current
            if(map){
              map.setLayoutProperty('avalanche-layer','visibility', e.target.checked ? 'visible' : 'none')
            }
          }} /> Show avalanche forecast
        </label>
        <label style={{marginLeft:12}}>
          <input type="checkbox" checked={showAnalysisLayer} onChange={e=>{
            setShowAnalysisLayer(e.target.checked)
            const map = mapRef.current
            if(map){
              map.setLayoutProperty('analysis-circle','visibility', e.target.checked? 'visible':'none')
              map.setLayoutProperty('analysis-arrow','visibility', e.target.checked? 'visible':'none')
            }
          }} /> Show analysis points
        </label>
        <button style={{marginLeft:12}} onClick={()=>{
          setAnalysisPoints([])
          const map = mapRef.current
          if(map){
            map.getSource('analysis').setData({type:'FeatureCollection',features:[]})
          }
        }}>Clear points</button>
        {analysis && (
          <div style={{marginTop:8}}>
            <div><strong>Location:</strong> {analysis.location.lat.toFixed(5)}, {analysis.location.lng.toFixed(5)}</div>
            <div><strong>Slope:</strong> {analysis.slope.toFixed(2)}°</div>
            <div><strong>Aspect:</strong> {analysis.aspect.toFixed(2)}°</div>
          </div>
        )}
      </div>
    </div>
  )
}
