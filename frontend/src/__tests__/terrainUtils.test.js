import {describe, it, expect} from 'vitest'
import {computeSlopeAspect} from '../lib/terrainUtils'

describe('computeSlopeAspect', ()=>{
  it('computes zero slope for flat surface', ()=>{
    const elev = [
      [100,100,100],
      [100,100,100],
      [100,100,100]
    ]
    const res = computeSlopeAspect(elev, 10)
    expect(res.slope).toBeCloseTo(0, 6)
  })

  it('computes expected slope for simple ramp', ()=>{
    // elevation increases to the east by 1m per cell (cellSize=10m) => dzdx = 0.1
    const elev = [
      [100,101,102],
      [100,101,102],
      [100,101,102]
    ]
    const res = computeSlopeAspect(elev, 10)
    // slope radians = atan(sqrt(dzdx^2)) = atan(0.1)
    expect(res.slope).toBeCloseTo(Math.atan(0.1) * 180/Math.PI, 2)
  })
})
