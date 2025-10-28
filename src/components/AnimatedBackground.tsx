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
      return {
        x: Math.random() * canvas!.width,
        y: Math.random() * canvas!.height,
        length: 100 + Math.random() * 200,
        speed: 2 + Math.random() * 4,
        angle: angle,
        opacity: 0.3 + Math.random() * 0.4,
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

        streak.x += Math.cos(streak.angle) * streak.speed
        streak.y += Math.sin(streak.angle) * streak.speed

        if (
          streak.x < -streak.length ||
          streak.x > canvas!.width + streak.length ||
          streak.y < -streak.length ||
          streak.y > canvas!.height + streak.length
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
