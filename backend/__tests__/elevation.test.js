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
})
