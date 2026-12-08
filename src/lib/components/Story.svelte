<script lang="ts">
  import { onMount } from 'svelte'

  const text = 'We make games you can finish in a weekend and still think about a month later.'
  const letters = [...text]
  let lit = $state(0)
  let el: HTMLElement

  onMount(() => {
    const update = () => {
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.35)))
      lit = Math.floor(p * letters.length)
    }
    addEventListener('scroll', update, { passive: true })
    update()
    return () => removeEventListener('scroll', update)
  })
</script>

<section class="story" id="studio">
  <h4>The studio</h4>
  <div class="big" bind:this={el}>
    {#each letters as ch, i}<span class:lit={i < lit}>{ch}</span>{/each}
  </div>
  <p>Wobblequill Games is a fictional studio of five people in a converted print shop. We keep our games small, our teams smaller and our crunch at zero.</p>
</section>

<style>
  .story { display: grid; grid-template-columns: 1fr 2.2fr; padding: 8vh 10vw; gap: 40px; }
  h4 { font-family: 'Syne', sans-serif; font-weight: 600; font-size: 24px; }
  .big { font-family: 'Syne', sans-serif; font-weight: 600; font-size: clamp(32px,4.4vw,68px); line-height: 1.08; }
  .big span { color: #4a4a4a; transition: color .3s; }
  .big span.lit { color: #fff; }
  p { grid-column: 2; font-size: 16px; line-height: 1.7; color: #bbb; max-width: 720px; }
  @media (max-width: 800px) { .story { grid-template-columns: 1fr; padding: 8vh 6vw; } p { grid-column: 1; } }
</style>
