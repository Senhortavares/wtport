import { useEffect, useRef, useState } from 'react'
import { isPortfolioSoundEnabled } from './storage'

const BINARY = ['0', '1']

function rand() {
  return BINARY[Math.floor(Math.random() * 2)]
}

export default function HackerTypewriter({ lines = [], onLineComplete }) {
  const [lineIndex, setLineIndex] = useState(0)
  const [text, setText] = useState('')
  const [scramble, setScramble] = useState('')
  const audioRef = useRef(null)

  const wait = (ms) => new Promise((r) => setTimeout(r, ms))

  function play() {
    if (!audioRef.current || !isPortfolioSoundEnabled()) return
    audioRef.current.currentTime = 0
    audioRef.current.volume = 0.15
    audioRef.current.play().catch(() => {})
  }

  useEffect(() => {
    async function run() {
      for (let i = 0; i < lines.length; i++) {
        setLineIndex(i)
        setText('')

        for (let c = 0; c < lines[i].length; c++) {
          for (let j = 0; j < 3; j++) {
            setScramble(rand())
            play()
            await wait(20) // MAIS RÁPIDO
          }

          setText((p) => p + lines[i][c])
          setScramble('')
          play()
          await wait(40) // MAIS RÁPIDO
        }

        if (onLineComplete) onLineComplete(i)

        await wait(300)
      }
    }

    run()
  }, [])

  return (
    <div className="font-mono text-cyan-300 space-y-1">
      <audio ref={audioRef} src="/sounds/hacker-typing.mp3" />

      {lines.map((_, i) => (
        <p key={i}>
          {'>'}{' '}
          {i < lineIndex
            ? lines[i]
            : i === lineIndex
            ? text + scramble
            : ''}
        </p>
      ))}
    </div>
  )
}