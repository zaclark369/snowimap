const express = require('express')
const app = express()
const port = process.env.PORT || 3000

app.get('/api/ping', (req, res) => {
  res.json({ok: true, ts: Date.now()})
})

// elevation endpoint: queries Open-Elevation API
app.get('/api/elevation', async (req, res) => {
  const {lat, lon} = req.query
  if(!lat || !lon){
    return res.status(400).json({error:'lat and lon required'})
  }
  try {
    const latNum = parseFloat(lat)
    const lonNum = parseFloat(lon)
    const url = `https://api.open-elevation.com/api/v1/lookup?locations=${latNum},${lonNum}`
    const r = await fetch(url)
    const data = await r.json()
    const elevation = data?.results?.[0]?.elevation ?? null
    return res.json({lat: latNum, lon: lonNum, elevation})
  } catch(err){
    console.error('elevation lookup failed', err)
    // fallback stub
    const elev = 1000 + parseFloat(lat) - parseFloat(lon)
    return res.json({lat: parseFloat(lat), lon: parseFloat(lon), elevation: elev, warning:'fallback stub'})
  }
})

// grid endpoint returns a 3x3 elevation window around a point.
app.get('/api/elevation-grid', async (req, res) => {
  const {lat, lon, delta} = req.query
  if(!lat || !lon){
    return res.status(400).json({error:'lat and lon required'})
  }
  const d = parseFloat(delta) || 0.0001 // degrees (~11m)
  const latNum = parseFloat(lat)
  const lonNum = parseFloat(lon)
  const points = []
  for(let i=-1;i<=1;i++){
    for(let j=-1;j<=1;j++){
      points.push(`${latNum + i*d},${lonNum + j*d}`)
    }
  }
  try {
    const url = `https://api.open-elevation.com/api/v1/lookup?locations=${points.join('|')}`
    const r = await fetch(url)
    const data = await r.json()
    const elevs = []
    for(let i=0;i<3;i++){
      elevs.push(data.results.slice(i*3,i*3+3).map(r=>r.elevation))
    }
    return res.json({lat: latNum, lon: lonNum, delta: d, elevations: elevs})
  } catch(err){
    console.error('elevation grid failed', err)
    return res.status(500).json({error:'elevation grid error'})
  }
})

if(require.main === module){
  // only start server when run directly
  app.listen(port, ()=> console.log(`Backend listening on ${port}`))
}

module.exports = app
