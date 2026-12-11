/**
 * Root component holding all application state.
 */

import { useState } from 'react'
import { ThemeProvider, CssBaseline, Box, TextField, Button, CircularProgress, Alert, Typography, Container } from '@mui/material'
import theme from './theme'
import MunicipalityPicker from './components/MunicipalityPicker'
import SurfaceList from './components/SurfaceList'
import ResultsPanel from './components/ResultsPanel'
import { requestEstimate } from './api/client'
import { validate, hasErrors } from './validation'

export default function App() {
  const [step, setStep] = useState(1)
  const [municipalityId, setMunicipalityId] = useState('')
  const [surfaces, setSurfaces] = useState([])
  const [address, setAddress] = useState('')
  const [parcelAreaSqft, setParcelAreaSqft] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  const errors = validate(surfaces, parcelAreaSqft)


  const handleSelect = id => {
    setMunicipalityId(id)
    setStep(2)

  }

  const handleCalculate = async () => {
    setSubmitted(true)
    if (hasErrors(errors) == true) {
      return
    }
    setLoading(true)
    setError(null)
    try {
      const data = await requestEstimate({
        surfaces: surfaces.map(s => {
          const { id, ...rest } = s
          return { ...rest, area_sqft: parseFloat(s.area_sqft) }
        }), municipality_id: municipalityId, address: address, parcel_area_sqft: parseFloat(parcelAreaSqft)
      })
      setResult(data)
      setStep(3)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)

    }
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="md">
        <Typography variant='h2' align='center' color='primary'>Stormwater Advisor</Typography>
        <Typography variant='subtitle1' align='center' sx={{ mb: 3 }}>An estimation tool for stormwater fees and potential savings</Typography>
        {step === 1 && <MunicipalityPicker onSelect={handleSelect}></MunicipalityPicker>}
        {step === 2 && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Typography variant='h5'>Step 2: Enter the surfaces you would like to include in the estimate.</Typography>
            <TextField label="Address" value={address} onChange={event => setAddress(event.target.value)}></TextField>
            <TextField
              type="number"
              label="Parcel area (sq ft)"
              value={parcelAreaSqft}
              onChange={event => setParcelAreaSqft(event.target.value)}
              error={submitted && errors.parcelAreaSqft != null}
              helperText={submitted ? errors.parcelAreaSqft : ""}
            />
            <SurfaceList
              surfaces={surfaces}
              onChange={setSurfaces}
              errors={errors}
              submitted={submitted}
            />
            <Button disabled={loading} variant="contained" onClick={handleCalculate}>Calculate Estimate</Button>
            {loading == true && <CircularProgress />}
            {error !== null && <Alert severity="error">{error}</Alert>}
          </Box>
        )}
        {step === 3 && <ResultsPanel result={result} />}
      </Container>
    </ThemeProvider>
  )

}
