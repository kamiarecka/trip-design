import { createTheme } from '@mui/material/styles'

const volcanicSlag = '#3D3D3D'
const alpineIce = '#EBECEE'
const lichenGreen = '#C4E326'
const summitStone = '#8A8C8F'

const focusOutline = { outline: `2px solid ${volcanicSlag}`, outlineOffset: 2 }

export const theme = createTheme({
  cssVariables: true,
  palette: {
    primary: { main: lichenGreen, contrastText: volcanicSlag },
    secondary: { main: volcanicSlag },
    background: { default: alpineIce, paper: '#fff' },
    text: { primary: volcanicSlag, secondary: '#5F6164' },
    grey: { 500: summitStone },
    divider: summitStone,
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: "Roboto, system-ui, 'Segoe UI', sans-serif",
    h1: { fontSize: 24, fontWeight: 400, lineHeight: 1.4 },
    h2: { fontSize: 16, fontWeight: 400, lineHeight: 1.4 },
    body1: { fontSize: 16, lineHeight: 1.4 },
    body2: { fontSize: 14, lineHeight: 1.4 },
    button: { fontSize: 16, fontWeight: 400, lineHeight: 1.4, textTransform: 'none' },
  },
  components: {
    MuiCssBaseline: { styleOverrides: { ':focus-visible': focusOutline } },
    MuiButtonBase: { styleOverrides: { root: { '&.Mui-focusVisible': focusOutline } } },
    MuiButton: { defaultProps: { color: 'secondary', disableElevation: true } },
    MuiTextField: { defaultProps: { color: 'secondary', size: 'small' } },
  },
})
