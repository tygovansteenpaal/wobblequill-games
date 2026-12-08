<script lang="ts">
  import { onMount } from 'svelte'
  import { games, image } from '../data'

  let cards: HTMLElement[] = $state([])

  // Each card shrinks and darkens as the next one slides over it.
  onMount(() => {
    const update = () => {
      cards.forEach((card, i) => {
        const next = cards[i + 1]
        if (!next) return
        const k = Math.min(1, Math.max(0, 1 - (next.getBoundingClientRect().top - card.getBoundingClientRect().top) / innerHeight))
        card.style.transform = `scale(${1 - k * 0.08})`
        card.style.filter = `brightness(${1 - k * 0.5})`
      })
    }
    addEventListener('scroll', update, { passive: true })
    update()
    return () => removeEventListener('scroll', update)
  })
</script>

<section class="games" id="games">
  <h2>GAMES</h2>
  <div class="stack">
    {#each games as game, i}
      <article class="card" id={game.id} bind:this={cards[i]}>
        <img src={image(game.image)} alt="{game.title} key art" loading="lazy" />
        <div class="label">
          <h3>{game.title}<span>{game.genre} · {game.platforms}</span></h3>
          <div>
            <em class:live={game.status === 'Out now'}>{game.status}</em>
            <p>{game.pitch}</p>
          </div>
        </div>
      </article>
    {/each}
  </div>
</section>

<style>
  .games { padding: 10vh 0 0; }
  h2 { font-family: 'Syne', sans-serif; font-weight: 700; font-size: clamp(90px,17vw,280px); text-align: center; line-height: 1; background: linear-gradient(100deg,#fff 10%,#9a9a9a 45%,#3a3a3a 80%); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .stack { padding: 0 10vw 10vh; }
  .card { position: sticky; top: 12vh; height: 76vh; border-radius: 22px; overflow: hidden; margin-bottom: 8vh; background: #000; transform-origin: center top; }
  .card img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .card::after { content: ""; position: absolute; inset: 0; background: linear-gradient(transparent 45%, rgba(0,0,0,.8)); }
  .label { position: absolute; left: 30px; bottom: 26px; right: 30px; display: flex; justify-content: space-between; align-items: flex-end; gap: 20px; z-index: 2; }
  h3 { font-family: 'Syne', sans-serif; font-size: clamp(28px,3.4vw,52px); font-weight: 800; line-height: .95; text-transform: uppercase; }
  h3 span { display: block; font-size: 12px; color: #bbb; margin-top: 8px; font-family: 'Manrope', sans-serif; font-weight: 500; text-transform: none; }
  em { display: inline-block; font-style: normal; font-size: 11px; font-weight: 700; padding: 5px 12px; border-radius: 20px; background: rgba(255,255,255,.15); margin-bottom: 10px; }
  em.live { background: var(--accent); }
  p { font-size: 14px; color: #ddd; max-width: 380px; line-height: 1.5; }
  @media (max-width: 800px) {
    .stack { padding: 0 4vw 10vh; }
    .label { flex-direction: column; align-items: flex-start; left: 20px; right: 20px; bottom: 20px; }
  }
</style>
