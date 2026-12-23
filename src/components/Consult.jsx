import { useEffect, useRef } from 'react'
import './Consult.css'

// Plays the video silently on a loop. It restarts from the beginning each time
// the section scrolls into view, and pauses when it leaves the screen.
function Consult() {
  const ref = useRef(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.currentTime = 0
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="consult" id="consult">
      <video
        ref={ref}
        className="consult__video"
        src="/images/sol1.mp4"
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Animated robot hanging from a Free Estimate tag"
      />
    </section>
  )
}

export default Consult
