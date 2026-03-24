import { useEffect, useState } from 'react'

export default function HackerBoot({ onFinish }) {
  const [lines, setLines] = useState([])
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  const boot = [
    'Initializing system...',
    'Bypassing firewall...',
    'Decrypting interface...',
    'Connecting...',
  ]

  useEffect(() => {
    let lineInterval
    let progressInterval

    let i = 0

    lineInterval = setInterval(() => {
      if (i < boot.length) {
        setLines((prev) => [...prev, boot[i]])
        i++
        return
      }

      clearInterval(lineInterval)

      let p = 0
      progressInterval = setInterval(() => {
        p += 12
        if (p >= 100) {
          p = 100
          setProgress(p)
          clearInterval(progressInterval)
          setDone(true)

          setTimeout(() => {
            if (onFinish) onFinish()
          }, 700)

          return
        }

        setProgress(p)
      }, 120)
    }, 380)

    return () => {
      clearInterval(lineInterval)
      clearInterval(progressInterval)
    }
  }, [onFinish])

  return (
    <div className="pointer-events-none font-mono text-cyan-300 opacity-80">
      {lines.map((line, index) => (
        <p key={index}>
          {'> '} {line}
        </p>
      ))}

      {!done && (
        <>
          <div className="mt-2 h-2 overflow-hidden rounded bg-black/40">
            <div
              className="h-full bg-cyan-400 transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-1 text-xs">{progress}%</p>
        </>
      )}

      {done && <p className="mt-2 text-emerald-400">ACCESS GRANTED</p>}
    </div>
  )
}