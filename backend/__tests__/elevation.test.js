const request = require('supertest')
const express = require('express')

// Import the app from index.js by exporting it there
const app = require('../index')

describe('GET /api/elevation', () => {
  it('returns 400 when missing params', async () => {
    const res = await request(app).get('/api/elevation')
    expect(res.statusCode).toBe(400)
    expect(res.body.error).toBeDefined()
  })

  it('returns elevation for valid coords', async () => {
    const res = await request(app)
      .get('/api/elevation')
      .query({lat: '45', lon: '7'})
    expect(res.statusCode).toBe(200)
    expect(res.body).toHaveProperty('elevation')
    expect(typeof res.body.elevation).toBe('number')
  })

  it('returns a 3x3 elevation grid', async () => {
    const res = await request(app)
      .get('/api/elevation-grid')
      .query({lat: '45', lon: '7', delta: '0.0001'})
    expect(res.statusCode).toBe(200)
    expect(res.body).toHaveProperty('elevations')
    expect(Array.isArray(res.body.elevations)).toBe(true)
    expect(res.body.elevations.length).toBe(3)
    res.body.elevations.forEach(row => expect(row.length).toBe(3))
  })
})
