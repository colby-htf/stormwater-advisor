/**
 * API client — the only file that calls fetch().
 */

const BASE = import.meta.env.VITE_API_BASE ?? '/api'

export async function fetchMunicipalities() {
  let res
  try {
    res = await fetch(`${BASE}/municipalities`)
  } catch (err) {
    throw new Error("Couldn't fetch municipality data.")
  }
  if (!res.ok) {
    throw new Error("The service answered with a problem. Please try again later.")
  }
  return res.json()
}


export async function requestEstimate({ surfaces, municipality_id, address, parcel_area_sqft }) {
  let res
  try {
    res = await fetch(`${BASE}/estimate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ surfaces, municipality_id, address, parcel_area_sqft }),
    })
  } catch (err) {
    throw new Error("Estimation service cannot be reached. Please try again later.")
  }
  if (!res.ok) {
    if (res.status === 422) {
      const body = await res.json()
      const message = body?.detail?.[0]?.msg
      throw new Error("Please check your message: " + message)
    }
    throw new Error("Estimation cannot be completed at this time. Please try again later.")
  }
  return res.json()
}
