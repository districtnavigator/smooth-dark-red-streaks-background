import { useEffect, useRef } from 'react'

interface Streak {
  x: number
  y: number
  length: number
  speed: number
  angle: number
  opacity: number
  width: number
}

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const streaks: Streak[] = []
    const streakCount = 15

    for (let i = 0; i < streakCount; i++) {
      streaks.push(createStreak())
    }

    function createStreak(): Streak {
      const angle = Math.random() * Math.PI * 2
      const edge = Math.floor(Math.random() * 4)
      let x: number, y: number
      
      if (edge === 0) {
        x = Math.random() * canvas!.width
        y = -50
      } else if (edge === 1) {
        x = canvas!.width + 50
        y = Math.random() * canvas!.height
      } else if (edge === 2) {
        x = Math.random() * canvas!.width
        y = canvas!.height + 50
      } else {
        x = -50
        y = Math.random() * canvas!.height
      }
      
      return {
        x,
        y,
        length: 100 + Math.random() * 200,
        speed: 6 + Math.random() * 8,
        angle: angle,
        opacity: 0.4 + Math.random() * 0.5,
        width: 2 + Math.random() * 3
      }
    }

    const fps = 12
    const frameDelay = 1000 / fps
    let lastFrameTime = 0
    let animationId: number

    function animate(currentTime: number) {
      animationId = requestAnimationFrame(animate)

      const timeSinceLastFrame = currentTime - lastFrameTime
      if (timeSinceLastFrame < frameDelay) return

      lastFrameTime = currentTime - (timeSinceLastFrame % frameDelay)

      ctx!.fillStyle = 'oklch(0.15 0 0)'
      ctx!.fillRect(0, 0, canvas!.width, canvas!.height)

      streaks.forEach((streak) => {
        ctx!.shadowBlur = 20
        ctx!.shadowColor = `oklch(0.35 0.15 25 / ${streak.opacity})`
        
        const gradient = ctx!.createLinearGradient(
          streak.x,
          streak.y,
          streak.x + Math.cos(streak.angle) * streak.length,
          streak.y + Math.sin(streak.angle) * streak.length
        )
        
        gradient.addColorStop(0, `oklch(0.35 0.15 25 / 0)`)
        gradient.addColorStop(0.5, `oklch(0.35 0.15 25 / ${streak.opacity})`)
        gradient.addColorStop(1, `oklch(0.35 0.15 25 / 0)`)

        ctx!.strokeStyle = gradient
        ctx!.lineWidth = streak.width
        ctx!.lineCap = 'round'

        ctx!.beginPath()
        ctx!.moveTo(streak.x, streak.y)
        ctx!.lineTo(
          streak.x + Math.cos(streak.angle) * streak.length,
          streak.y + Math.sin(streak.angle) * streak.length
        )
        ctx!.stroke()

        ctx!.shadowBlur = 0

        streak.x += Math.cos(streak.angle) * streak.speed
        streak.y += Math.sin(streak.angle) * streak.speed

        const buffer = 300
        if (
          streak.x < -buffer ||
          streak.x > canvas!.width + buffer ||
          streak.y < -buffer ||
          streak.y > canvas!.height + buffer
        ) {
          Object.assign(streak, createStreak())
        }
      })
    }

    animationId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-10"
    />
  )
}
