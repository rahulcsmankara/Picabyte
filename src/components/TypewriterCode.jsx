import { useEffect, useRef, useState } from 'react'

// Each token: { type: 'kw'|'fn'|'str'|'cm'|'op'|'plain', text: string }
const CODE_LINES = [
  [{ type:'cm',    text:'// Enterprise technology. Delivered.' }],
  [{ type:'plain', text:'' }],
  [{ type:'kw',    text:'const ' }, { type:'fn', text:'picabyte' }, { type:'op', text:' = {' }],
  [{ type:'plain', text:'  ' }, { type:'str', text:'uptime' },      { type:'op', text:': ' }, { type:'fn', text:'"99.9%"' },       { type:'op', text:',' }],
  [{ type:'plain', text:'  ' }, { type:'str', text:'support' },     { type:'op', text:': ' }, { type:'fn', text:'"24/7"' },        { type:'op', text:',' }],
  [{ type:'plain', text:'  ' }, { type:'str', text:'services' },    { type:'op', text:': ' }, { type:'fn', text:'6' },             { type:'op', text:',' }],
  [{ type:'plain', text:'  ' }, { type:'str', text:'countries' },   { type:'op', text:': ' }, { type:'fn', text:'["IN","AE","GB"]' }, { type:'op', text:',' }],
  [{ type:'plain', text:'  ' }, { type:'str', text:'certified' },   { type:'op', text:': ' }, { type:'fn', text:'true' },          { type:'op', text:',' }],
  [{ type:'op',    text:'}' }],
  [{ type:'plain', text:'' }],
  [{ type:'cm',    text:'// Precision in every byte.' }],
  [{ type:'kw',    text:'export default ' }, { type:'fn', text:'picabyte' }],
]

const CHAR_DELAY = 28   // ms per character
const LINE_PAUSE = 60   // pause after finishing a line
const END_PAUSE  = 2200 // pause at end before restarting
const BLINK_PAUSE = 800 // cursor blink pause at start

function tokenClass(type) {
  if (type === 'kw')    return 'tw-kw'
  if (type === 'fn')    return 'tw-fn'
  if (type === 'str')   return 'tw-str'
  if (type === 'cm')    return 'tw-cm'
  if (type === 'op')    return 'tw-op'
  return 'tw-plain'
}

export default function TypewriterCode({ active }) {
  // renderedLines: array of lines, each line = array of {cls, text(so far)}
  const [renderedLines, setRenderedLines] = useState([])
  const [cursorVisible, setCursorVisible] = useState(true)
  const timerRef  = useRef(null)
  const activeRef = useRef(active)

  useEffect(() => { activeRef.current = active }, [active])

  useEffect(() => {
    let cancelled = false

    const delay = ms => new Promise(res => {
      timerRef.current = setTimeout(() => {
        if (!cancelled) res()
      }, ms)
    })

    async function run() {
      // Initial blink pause
      await delay(BLINK_PAUSE)

      while (!cancelled) {
        setRenderedLines([])

        for (let li = 0; li < CODE_LINES.length; li++) {
          if (cancelled) return
          const tokens = CODE_LINES[li]

          // Add blank line row
          setRenderedLines(prev => [...prev, []])

          // Type each token
          for (let ti = 0; ti < tokens.length; ti++) {
            const { type, text } = tokens[ti]
            const cls = tokenClass(type)

            for (let ci = 0; ci < text.length; ci++) {
              if (cancelled) return
              const charsSoFar = text.slice(0, ci + 1)
              setRenderedLines(prev => {
                const next = prev.map(l => [...l])
                const line = next[li]
                if (line[ti]) {
                  line[ti] = { cls, text: charsSoFar }
                } else {
                  line[ti] = { cls, text: charsSoFar }
                }
                return next
              })
              await delay(CHAR_DELAY)
            }
          }

          await delay(LINE_PAUSE)
        }

        await delay(END_PAUSE)
      }
    }

    run()

    return () => {
      cancelled = true
      clearTimeout(timerRef.current)
    }
  }, [])

  // Blinking cursor
  useEffect(() => {
    const id = setInterval(() => setCursorVisible(v => !v), 530)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="tw-block">
      {renderedLines.map((line, li) => (
        <div key={li} className="tw-line">
          {line.map((tok, ti) => (
            <span key={ti} className={tok.cls}>{tok.text}</span>
          ))}
          {/* cursor sits after last char of last rendered line */}
          {li === renderedLines.length - 1 && (
            <span className={`tw-cursor${cursorVisible ? ' tw-cursor-on' : ''}`} />
          )}
        </div>
      ))}
    </div>
  )
}
