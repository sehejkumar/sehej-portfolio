//TerminalCanvas.tsx
'use client'
import { useEffect, useRef } from 'react'

const CODE_LINES = [
  { text: 'async def build_rag_pipeline():', color: '#7F77DD' },
  { text: '  embeddings = SentenceTransformer()', color: '#5F5E5A' },
  { text: '  db = ChromaDB.connect()', color: '#5F5E5A' },
  { text: '  return RAGChain(embeddings, db)', color: '#5F5E5A' },
  { text: 'class DistributedCache:', color: '#7F77DD' },
  { text: '  def __init__(self, nodes):', color: '#888780' },
  { text: '    self.ring = ConsistentHash(nodes)', color: '#5F5E5A' },
  { text: '@app.route("/api/query")', color: '#1D9E75' },
  { text: 'async def query_handler(req):', color: '#7F77DD' },
  { text: '  ctx = await retrieve(req.query)', color: '#5F5E5A' },
  { text: '  return stream_llm(ctx)', color: '#5F5E5A' },
  { text: 'SELECT e.id, COUNT(v.id)', color: '#5DCAA5' },
  { text: 'FROM embeddings e JOIN vectors v', color: '#5DCAA5' },
  { text: 'WHERE cosine_sim > 0.87', color: '#5DCAA5' },
  { text: 'docker build -t lexai:prod .', color: '#1D9E75' },
  { text: 'kubectl apply -f deploy.yaml', color: '#1D9E75' },
  { text: '{"model":"llama-3.3-70b",', color: '#EF9F27' },
  { text: ' "stream":true,"temp":0.1}', color: '#EF9F27' },
  { text: 'fn process_batch<T: Send>(', color: '#AFA9EC' },
  { text: '  items: Vec<T>) -> JoinHandle', color: '#AFA9EC' },
  { text: 'git push origin main', color: '#1D9E75' },
  { text: 'pip install chromadb fastapi', color: '#888780' },
]

interface Particle {
  text: string
  color: string
  x: number
  y: number
  depth: number
  speed: number
  drift: number
  opacity: number
  size: number
}

export default function TerminalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: 0.5, y: 0.5 })
  const particlesRef = useRef<Particle[]>([])
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let width = canvas.offsetWidth
    let height = canvas.offsetHeight

    function resize() {
      width = canvas!.offsetWidth
      height = canvas!.offsetHeight
      canvas!.width = width * devicePixelRatio
      canvas!.height = height * devicePixelRatio
      ctx.scale(devicePixelRatio, devicePixelRatio)
    }
    resize()

    // Build particles
    particlesRef.current = Array.from({ length: 30 }, (_, i) => {
      const line = CODE_LINES[i % CODE_LINES.length]
      const depth = 0.2 + Math.random() * 0.8
      return {
        text: line.text,
        color: line.color,
        x: Math.random(),
        y: Math.random(),
        depth,
        speed: 0.00005 + depth * 0.00009,
        drift: (Math.random() - 0.5) * 0.00002,
        opacity: depth * 0.75,
        size: 9 + depth * 5,
      }
    })

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      }
    }
    canvas.addEventListener('mousemove', onMouseMove)

    let t = 0
    function draw() {
      ctx.clearRect(0, 0, width, height)
      const mx = mouseRef.current.x - 0.5
      const my = mouseRef.current.y - 0.5

      for (const p of particlesRef.current) {
        p.y -= p.speed
        p.x += p.drift
        if (p.y < -0.05) { p.y = 1.05; p.x = Math.random() }
        if (p.x < 0 || p.x > 1) p.drift *= -1

        const px = (p.x + mx * p.depth * 0.14) * width
        const py = (p.y + my * p.depth * 0.1) * height

        ctx.save()
        ctx.globalAlpha = Math.min(0.9, p.opacity)
        ctx.font = `${Math.round(p.size)}px monospace`
        ctx.fillStyle = p.color
        ctx.fillText(p.text, px, py)
        ctx.restore()
      }

      // Scan line
      const scanY = ((t * 0.00012) % 1) * height
      ctx.save()
      ctx.globalAlpha = 0.03
      ctx.fillStyle = '#7F77DD'
      ctx.fillRect(0, scanY - 1, width, 2)
      ctx.restore()

      t++
      rafRef.current = requestAnimationFrame(draw)
    }

    draw()
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(rafRef.current)
      canvas.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ display: 'block' }}
    />
  )
}