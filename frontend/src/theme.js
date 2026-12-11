/**
 * Material UI theme configuration.
 */

import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    primary: { main: '#215732' },
    secondary: { main: '#FFC72C' },
  },
  typography: {
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    h2: { fontSize: '2.5rem' },
  },
  components: {
    MuiTableCell: {
      styleOverrides: {
        sizeSmall: { padding: '6px 8px' },
      }
    }
  }
  })

export default theme
