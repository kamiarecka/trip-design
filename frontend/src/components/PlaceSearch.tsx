import { useEffect, useRef, useState } from 'react'
import Autocomplete from '@mui/material/Autocomplete'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import TextField from '@mui/material/TextField'
import { isSearchAvailable, searchPlaces, type SearchResult } from '../geo'

const MIN_LENGTH = 3
const DEBOUNCE_MS = 300

type Props = {
  getCenter: () => { lon: number; lat: number }
  onSelect: (result: SearchResult) => void
}

function PlaceSearch({ getCenter, onSelect }: Props) {
  const [text, setText] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const cancelSearch = useRef<() => void>(undefined)

  useEffect(() => () => cancelSearch.current?.(), [])

  function search(value: string) {
    cancelSearch.current?.()
    setResults([])
    const query = value.trim()
    if (query.length < MIN_LENGTH) {
      setStatus('idle')
      return
    }

    setStatus('loading')
    const controller = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const found = await searchPlaces(query, getCenter(), controller.signal)
        if (controller.signal.aborted) return
        setResults(found)
        setStatus('idle')
      } catch {
        if (!controller.signal.aborted) setStatus('error')
      }
    }, DEBOUNCE_MS)
    cancelSearch.current = () => {
      clearTimeout(timer)
      controller.abort()
    }
  }

  function getEmptyText() {
    if (status === 'error') return 'Search failed. Try again in a moment.'
    if (text.trim().length < MIN_LENGTH) return `Type at least ${MIN_LENGTH} characters`
    return 'No places found. Click the map to add your own.'
  }

  return (
    <Autocomplete
      sx={{
        position: 'absolute',
        top: 14,
        left: 14,
        width: 'min(320px, calc(100% - 28px))',
        bgcolor: 'background.paper',
        borderRadius: 1,
      }}
      size="small"
      forcePopupIcon={false}
      disabled={!isSearchAvailable}
      value={null}
      inputValue={text}
      options={results}
      loading={status === 'loading'}
      loadingText="Searching…"
      noOptionsText={getEmptyText()}
      filterOptions={(options) => options}
      getOptionLabel={(option) => option.name}
      getOptionKey={(option) => option.id}
      onInputChange={(_, value, reason) => {
        if (reason !== 'input' && reason !== 'clear') return
        setText(value)
        search(value)
      }}
      onChange={(_, option) => {
        if (!option) return
        setText(option.name)
        onSelect(option)
      }}
      renderOption={({ key, ...props }, option) => (
        <ListItem key={key} {...props}>
          <ListItemText primary={option.name} secondary={option.address} />
        </ListItem>
      )}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder={isSearchAvailable ? 'Search for a place...' : 'Search is off: no API key'}
          slotProps={{
            ...params.slotProps,
            htmlInput: { ...params.slotProps.htmlInput, 'aria-label': 'Search for a place' },
          }}
        />
      )}
    />
  )
}

export default PlaceSearch
