const express = require('express')
const app = express()
const port = process.env.PORT || 3000

app.get('/api/ping', (req, res) => {
  res.json({ok: true, ts: Date.now()})
})

app.listen(port, ()=> console.log(`Backend listening on ${port}`))
