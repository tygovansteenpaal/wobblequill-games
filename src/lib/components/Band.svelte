<script lang="ts">
  let { items, reverse = false }: { items: string[]; reverse?: boolean } = $props()
  const repeated = Array.from({ length: 12 }, () => items).flat()
</script>

<div class="band" class:reverse aria-hidden="true">
  <div class="track">
    {#each repeated as item}<span>{item} ✦</span>{/each}
  </div>
</div>

<style>
  .band { margin: 14vh 0 10vh; transform: rotate(3deg); background: #fff; color: #000; padding: 10px 0; overflow: hidden; width: 110vw; margin-left: -5vw; }
  .band.reverse { transform: rotate(-2deg); background: var(--accent); }
  .track { display: flex; gap: 40px; width: max-content; animation: marquee 30s linear infinite; font-weight: 600; font-size: 17px; white-space: nowrap; }
  .reverse .track { animation-direction: reverse; }
  @keyframes marquee { to { transform: translateX(-50%); } }
</style>
