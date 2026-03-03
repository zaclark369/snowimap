import React, {useEffect, useRef} from 'react'
import maplibregl from 'maplibre-gl'

export default function App(){
  const mapContainer = useRef(null)

  useEffect(()=>{
    if(!mapContainer.current) return
    const map = new maplibregl.Map({
      container: mapContainer.current,
      style: 'https://demotiles.maplibre.org/style.json',
      center: [10, 46],
      zoom: 8
    })

    // Add a simple geolocation control
    map.addControl(new maplibregl.GeolocateControl({
      positionOptions: {enableHighAccuracy: true},
      trackUserLocation: true
    }))

    return ()=> map.remove()
  },[])

  return (
    <div id="map" ref={mapContainer} style={{width:'100%',height:'100vh'}} />
  )
}
