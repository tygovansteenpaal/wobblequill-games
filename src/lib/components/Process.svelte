<script lang="ts">
  import { fade } from 'svelte/transition'
  import { image, process } from '../data'

  let active = $state(0)
  const step = $derived(process[active])
</script>

<section class="process" id="process">
  <div class="tabs" role="tablist">
    {#each process as p, i}
      <button type="button" role="tab" aria-selected={i === active} class:on={i === active} onclick={() => (active = i)}>
        0{i + 1} {p.title}
      </button>
    {/each}
  </div>
  {#key active}
    <div class="body" in:fade={{ duration: 400 }}>
      <img src={image(step.image)} alt={step.title} />
      <div>
        <h3>{step.title}</h3>
        <p>{step.text}</p>
      </div>
    </div>
  {/key}
</section>

<style>
  .process { padding: 10vh 10vw; }
  .tabs { display: flex; gap: 10px; margin-bottom: 40px; flex-wrap: wrap; }
  button { background: none; border: 1px solid #444; color: #fff; border-radius: 30px; padding: 10px 24px; font: 600 13px 'Manrope', sans-serif; cursor: pointer; transition: all .3s; }
  button:hover { border-color: #fff; }
  button.on { background: #fff; color: #000; border-color: #fff; }
  .body { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center; }
  img { width: 100%; aspect-ratio: 4/3; object-fit: cover; border-radius: 18px; display: block; }
  h3 { font-family: 'Syne', sans-serif; font-size: clamp(30px,3.4vw,54px); line-height: 1.05; margin-bottom: 18px; font-weight: 800; text-transform: uppercase; }
  p { color: #bbb; line-height: 1.7; font-size: 16px; }
  @media (max-width: 800px) { .process { padding: 10vh 6vw; } .body { grid-template-columns: 1fr; } }
</style>
