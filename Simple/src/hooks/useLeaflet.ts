import { useEffect, useState } from 'react'

export function useLeaflet() {
  const [leaflet, setLeaflet] = useState<typeof import('leaflet') | null>(null)

  useEffect(() => {
    import('leaflet').then(setLeaflet)
  }, [])

  return leaflet
}
