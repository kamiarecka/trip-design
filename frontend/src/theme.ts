import { createTheme } from '@mui/material/styles'

const volcanicSlag = '#3D3D3D'
const alpineIce = '#EBECEE'
const lichenGreen = '#C4E326'
const summitStone = '#8A8C8F'

// With cssVariables on, index.css reads these colors as --mui-palette-*.
export const theme = createTheme({
  cssVariables: true,
  palette: {
    primary: { main: lichenGreen, contrastText: volcanicSlag },
    secondary: { main: volcanicSlag },
    background: { default: alpineIce, paper: '#fff' },
    // Darker Summit stone: the original is too light for small text.
    text: { primary: volcanicSlag, secondary: '#5F6164' },
    grey: { 500: summitStone },
    divider: summitStone,
  },
})
