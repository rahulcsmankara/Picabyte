import { useEffect, useRef } from 'react'

export default function Cursor() {
  const curRef = useRef(null)
  const rngRef = useRef(null)
  const mx = useRef(0), my = useRef(0)
  const rx = useRef(0), ry = useRef(0)

  useEffect(() => {
    const onMove = e => {
      mx.current = e.clientX
      my.current = e.clientY
      if (curRef.current) {
        curRef.current.style.left = e.clientX + 'px'
        curRef.current.style.top  = e.clientY + 'px'
      }
    }
    document.addEventListener('mousemove', onMove)

    let raf
    const animate = () => {
      rx.current += (mx.current - rx.current) * 0.12
      ry.current += (my.current - ry.current) * 0.12
      if (rngRef.current) {
        rngRef.current.style.left = rx.current + 'px'
        rngRef.current.style.top  = ry.current + 'px'
      }
      raf = requestAnimationFrame(animate)
    }
    animate()

    const grow = () => {
      if (!curRef.current || !rngRef.current) return
      curRef.current.style.width  = '5px'
      curRef.current.style.height = '5px'
      rngRef.current.style.width  = '52px'
      rngRef.current.style.height = '52px'
      rngRef.current.style.borderColor = 'rgba(0,102,255,0.55)'
    }
    const shrink = () => {
      if (!curRef.current || !rngRef.current) return
      curRef.current.style.width  = '8px'
      curRef.current.style.height = '8px'
      rngRef.current.style.width  = '40px'
      rngRef.current.style.height = '40px'
      rngRef.current.style.borderColor = 'rgba(0,212,255,0.38)'
    }
    document.querySelectorAll('a,button').forEach(el => {
      el.addEventListener('mouseenter', grow)
      el.addEventListener('mouseleave', shrink)
    })

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={curRef} style={{
        position:'fixed',width:'8px',height:'8px',background:'#00D4FF',
        borderRadius:'50%',pointerEvents:'none',zIndex:9999,
        transform:'translate(-50%,-50%)',transition:'width .2s,height .2s'
      }} />
      <div ref={rngRef} style={{
        position:'fixed',width:'40px',height:'40px',
        border:'1px solid rgba(0,212,255,0.38)',borderRadius:'50%',
        pointerEvents:'none',zIndex:9998,transform:'translate(-50%,-50%)',
        transition:'width .3s,height .3s,border-color .3s'
      }} />
      <div className="scanline" />
    </>
  )
}
