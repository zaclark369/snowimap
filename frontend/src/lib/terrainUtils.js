// Utilities for terrain analysis.
// computeSlopeAspect uses a 3x3 elevation window (meters) and the cell size (meters)
// Returns slope (degrees) and aspect (degrees, 0 = North, clockwise)

export function computeSlopeAspect(elev, cellSize){
  if(!Array.isArray(elev) || elev.length !== 3 || elev.some(r=>r.length!==3)){
    throw new Error('elev must be a 3x3 array')
  }

  // Horn's method for gradients
  // dz/dx = ((z3 + 2*z6 + z9) - (z1 + 2*z4 + z7)) / (8*cellSize)
  // dz/dy = ((z7 + 2*z8 + z9) - (z1 + 2*z2 + z3)) / (8*cellSize)
  const z = elev
  const dzdx = ((z[0][2] + 2*z[1][2] + z[2][2]) - (z[0][0] + 2*z[1][0] + z[2][0])) / (8 * cellSize)
  const dzdy = ((z[2][0] + 2*z[2][1] + z[2][2]) - (z[0][0] + 2*z[0][1] + z[0][2])) / (8 * cellSize)

  const slopeRad = Math.atan(Math.sqrt(dzdx*dzdx + dzdy*dzdy))
  const slopeDeg = slopeRad * 180 / Math.PI

  // aspect: direction of maximum slope, measured clockwise from north
  let aspectRad = Math.atan2(dzdx, dzdy) // note ordering to get 0 = north
  if(aspectRad < 0) aspectRad += 2*Math.PI
  const aspectDeg = aspectRad * 180 / Math.PI

  return {slope: slopeDeg, aspect: aspectDeg, dzdx, dzdy}
}

export default {computeSlopeAspect}
