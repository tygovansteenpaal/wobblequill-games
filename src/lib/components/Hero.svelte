<script lang="ts">
  import { onMount } from 'svelte'
  import { games, image } from '../data'

  // x, y (vw / vh), width, height (vw), rotation
  const layout = [
    [4, 10, 17, 12, -12], [18, 62, 13, 10, 8], [42, 4, 10, 14, 4], [74, 6, 18, 13, -8],
    [4, 50, 11, 8, 10], [78, 42, 15, 11, 6], [70, 74, 19, 12, -4], [44, 80, 10, 9, 12],
  ]
  const cards = layout.map(([x, y, w, h, r], i) => ({ x, y, w, h, r, z: (i % 3) * 60 - 40, game: games[i % games.length] }))

  let els: HTMLAnchorElement[] = $state([])
  let canvas: HTMLCanvasElement

  onMount(() => {
    let mx = 0, my = 0, frame = 0
    const onMove = (e: MouseEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5 }
    addEventListener('mousemove', onMove)

    const ctx = canvas.getContext('2d')!
    let dots: { x: number; y: number; v: number; a: number }[] = []
    const size = () => {
      canvas.width = innerWidth
      canvas.height = innerHeight
      dots = Array.from({ length: 220 }, () => ({
        x: innerWidth / 2 + (Math.random() - 0.5) * innerWidth * 0.6,
        y: innerHeight / 2 + (Math.random() - 0.5) * innerHeight * 0.5,
        v: Math.random() * 0.3 + 0.05, a: Math.random() * 6.28,
      }))
    }
    size()
    addEventListener('resize', size)

    const loop = (t: number) => {
      els.forEach((el, i) => {
        if (!el) return
        const { z, r } = cards[i]
        const fx = Math.sin(t / 1600 + i) * 8, fy = Math.cos(t / 1900 + i) * 10
        el.style.transform = `translate3d(${mx * z * 0.8 + fx}px, ${my * z * 0.8 + fy - scrollY * (0.2 + i * 0.05)}px, ${z}px) rotateY(${mx * 25 + r}deg) rotateX(${-my * 20}deg) rotateZ(${r * 0.4}deg)`
      })
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = 'rgba(255,255,255,.35)'
      dots.forEach((d) => { d.a += 0.004; d.x += Math.cos(d.a) * d.v; d.y += Math.sin(d.a) * d.v; ctx.fillRect(d.x, d.y, 1.2, 1.2) })
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)

    return () => { cancelAnimationFrame(frame); removeEventListener('mousemove', onMove); removeEventListener('resize', size) }
  })
</script>

<section class="hero" id="top">
  <canvas bind:this={canvas} aria-hidden="true"></canvas>
  {#each cards as c, i}
    <a
      bind:this={els[i]}
      class="card"
      href="#{c.game.id}"
      aria-label={c.game.title}
      style="left:{c.x}vw; top:{c.y}vh; width:{c.w}vw; height:{c.h}vw; background-image:url({image(c.game.image)})"
    ></a>
  {/each}
  <div class="copy">
    <h1><span><b>Wobblequill</b></span><span><b>Games</b></span></h1>
    <p>A small independent studio making short, strange and finished games.</p>
  </div>
</section>

<style>
  .hero { height: 100vh; position: relative; overflow: hidden; perspective: 1200px; }
  canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  .card { position: absolute; border-radius: 14px; box-shadow: 0 30px 60px rgba(0,0,0,.6); overflow: hidden; will-change: transform; background-size: cover; background-position: center; }
  .card::after { content: ""; position: absolute; inset: 0; background: linear-gradient(130deg, rgba(255,255,255,.22), transparent 40%); }
  .copy { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; z-index: 5; pointer-events: none; padding: 0 16px; }
  h1 { font-family: 'Syne', sans-serif; font-weight: 800; font-size: clamp(34px,7.4vw,116px); line-height: .9; text-transform: uppercase; text-shadow: 0 10px 40px rgba(0,0,0,.6); }
  h1 span { display: block; overflow: hidden; }
  h1 b { display: block; transform: translateY(105%); animation: up 1.1s cubic-bezier(.2,.8,.2,1) forwards; }
  h1 span:nth-child(2) b { animation-delay: .15s; }
  p { margin-top: 26px; font-size: 15px; color: #bbb; line-height: 1.6; opacity: 0; animation: fade 1s .7s forwards; max-width: 420px; }
  @keyframes up { to { transform: none; } }
  @keyframes fade { to { opacity: 1; } }
  @media (max-width: 800px) { h1 { font-size: 9.5vw; } }
</style>
