import { isPh } from '../content/placeholder'

// Renders a string; placeholders get the visible dashed marker.
export default function Txt({ v }: { v?: string }) {
  if (!v) return null
  return isPh(v) ? <span className="ph">{v}</span> : <>{v}</>
}
