import { useEffect } from 'react'
import { useMagicCursor, useWandLight } from '../hooks/useMagicCursor'
import { useThemeStore } from '../hooks/useThemeStore'

/**
 * MagicCursor component - renders the wand cursor with particle trail
 */
export const MagicCursor = () => {
  const { isLumosActive } = useThemeStore()
  useMagicCursor(true)
  useWandLight(isLumosActive)

  return null
}

export default MagicCursor
