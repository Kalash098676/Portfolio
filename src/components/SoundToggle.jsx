import { useEffect, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { setAmbient } from '../lib/ambient.js'

export default function SoundToggle() {
  const [on, setOn] = useState(false)
  useEffect(() => () => void setAmbient(false), [])

  const toggle = () => {
    setAmbient(!on)
    setOn(!on)
  }
  const Icon = on ? Volume2 : VolumeX
  return (
    <button type="button" className="icon-button" onClick={toggle} aria-pressed={on} aria-label="Background music" title={on ? 'Turn music off' : 'Turn music on'}>
      <Icon size={19} aria-hidden="true" />
    </button>
  )
}
