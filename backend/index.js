const express = require('express')
const app = express()
const port = process.env.PORT || 3000

app.get('/api/ping', (req, res) => {
  res.json({ok: true, ts: Date.now()})
})

// simple elevation proxy; in production this would call an elevation API or
// read offline DEM tiles. Accepts lat and lon query parameters.
app.get('/api/elevation', async (req, res) => {
  const {lat, lon} = req.query
  if(!lat || !lon){
    return res.status(400).json({error:'lat and lon required'})
  }
  // stub: return fake elevation based on lat/lon
  const elev = 1000 + parseFloat(lat) - parseFloat(lon)
  res.json({lat, lon, elevation: elev})
})

if(require.main === module){
  // only start server when run directly
  app.listen(port, ()=> console.log(`Backend listening on ${port}`))
}

module.exports = app
