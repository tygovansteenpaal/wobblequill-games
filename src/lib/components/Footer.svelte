<script lang="ts">
  import { repo } from '../data'
</script>

<footer id="contact">
  <h2>Let's play<br />something</h2>
  <div class="links">
    <a href="#games">See the games →</a>
    <a href={repo} target="_blank" rel="noopener">Source on GitHub →</a>
  </div>
  <div class="meta">
    <span>Fictional studio. Concept site by Tygo van Steenpaal, built with Svelte</span>
    <span>Images generated with Higgsfield</span>
  </div>
</footer>

<style>
  footer { padding: 16vh 10vw 40px; text-align: center; }
  h2 { font-family: 'Syne', sans-serif; font-size: clamp(50px,9vw,150px); font-weight: 800; line-height: .9; text-transform: uppercase; }
  .links { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; margin-top: 40px; }
  .links a { padding: 16px 30px; border-radius: 40px; background: #fff; color: #000; font-weight: 600; font-size: 14px; transition: background .3s, color .3s; }
  .links a:hover { background: var(--accent); color: #fff; }
  .meta { margin-top: 16vh; display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; color: #777; font-size: 12px; text-align: left; }
  @media (max-width: 800px) { footer { padding: 16vh 6vw 30px; } }
</style>
