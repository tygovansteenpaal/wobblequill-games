<script lang="ts">
  import { genres } from '../data'
</script>

<section class="genres">
  {#each genres as g, i}
    <div class="row"><h3>{g}</h3><span>0{i + 1}</span></div>
  {/each}
</section>

<style>
  .genres { padding: 6vh 10vw 16vh; }
  .row { border-top: 1px solid #2a2a2a; padding: 24px 0; display: grid; grid-template-columns: 1fr auto; align-items: center; }
  .row:last-child { border-bottom: 1px solid #2a2a2a; }
  h3 { font-family: 'Syne', sans-serif; font-size: clamp(34px,5vw,80px); font-weight: 800; line-height: .9; text-transform: uppercase; transition: letter-spacing .5s, color .5s; }
  .row:hover h3 { letter-spacing: .04em; color: var(--accent); }
  span { color: #777; font-size: 14px; }
  @media (max-width: 800px) { .genres { padding: 6vh 6vw 16vh; } }
</style>
