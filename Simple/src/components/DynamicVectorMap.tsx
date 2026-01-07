'use client'

import { HTMLAttributes, useEffect } from 'react'
import 'jsvectormap/dist/css/jsvectormap.css'

type VectorMapProps = {
  id: string
  mapName: 'canada' | 'iraq' | 'italy' | 'russia' | 'spain' | 'us-aea-en' | 'world' | 'world-merc'
  options?: any
} & HTMLAttributes<HTMLDivElement>

const DynamicVectorMap = ({ id, mapName, options = {}, ...props }: VectorMapProps) => {
  useEffect(() => {
    let instance: any

    const load = async () => {
      const jsvectormap = (await import('jsvectormap')).default
      if (!(window as any).jsVectorMap) {
        ;(window as any).jsVectorMap = jsvectormap
      }

      await import(`jsvectormap/dist/maps/${mapName}`)

      instance = new jsvectormap({
        selector: `#${id}`,
        map: mapName,
        ...options,
      })
    }

    load()

    return () => {
      instance?.destroy?.()
    }
  }, [id, mapName, options])

  return <div id={id} {...props} />
}

export default DynamicVectorMap
